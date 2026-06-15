"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { getProduct, DEFAULT_PRODUCT_KEY, formatEuro, isMembership } from "@/lib/products";
import { useFunnel } from "@/lib/store";
import { track } from "@/lib/track";
import { pixel } from "@/lib/pixel";
import { Button } from "./Button";

const TIMES = ["08:30", "10:00", "11:30", "14:00", "15:30", "17:00"];

function nextDays(count: number) {
  const days: { value: string; label: string }[] = [];
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  while (days.length < count) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() === 0) continue; // Sonntag: Apotheke zu
    days.push({
      value: d.toISOString().slice(0, 10),
      label: d.toLocaleDateString("de-DE", { weekday: "short", day: "2-digit", month: "2-digit" }),
    });
  }
  return days;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function CheckoutClient() {
  const router = useRouter();
  const { pharmacy, testKey, slot, setSlot } = useFunnel();
  const product = getProduct(testKey ?? DEFAULT_PRODUCT_KEY);
  const membership = isMembership(product?.key);

  const [day, setDay] = useState<string>("");
  const [time, setTime] = useState<string>("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string; consent?: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const days = useMemo(() => nextDays(6), []);

  // Ohne Apotheke/Test zurück in den Funnel.
  useEffect(() => {
    if (!pharmacy) router.replace("/apotheke");
    else if (!testKey) router.replace("/test");
  }, [pharmacy, testKey, router]);

  // Funnel-Schritt erreicht: DB-Event + Meta-Pixel InitiateCheckout.
  useEffect(() => {
    if (pharmacy && product) {
      track("CHECKOUT_VIEWED", {
        pharmacyId: pharmacy.id,
        testKey: product.key,
        price: product.price,
      });
      pixel.initiateCheckout(product.name, product.price);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const composed = day && time ? `${day} ${time}` : null;
    setSlot(composed);
  }, [day, time, setSlot]);

  function validate() {
    const e: typeof errors = {};
    if (!name.trim()) e.name = "Bitte gib deinen Namen an.";
    if (!EMAIL_RE.test(email)) e.email = "Bitte eine gültige E-Mail.";
    if (!consent) e.consent = "Bitte bestätige die Einwilligung.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleReserve() {
    if (!pharmacy || !product || submitting) return;
    if (!validate()) return;
    setSubmitting(true);
    setServerError(null);

    // Zentrale Conversion (DB) + Meta-Pixel Lead — an den echten Klick gekoppelt.
    await track("PAYMENT_CLICKED", {
      pharmacyId: pharmacy.id,
      pharmacyName: pharmacy.name,
      district: pharmacy.district,
      testKey: product.key,
      price: product.price,
      slot: slot ?? null,
    });
    pixel.lead(product.name, product.price, product.key);

    // Lead speichern (Name, E-Mail, gewähltes Panel).
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          name: name.trim(),
          consent: true,
          pharmacyId: pharmacy.id,
          pharmacyName: pharmacy.name,
          testKey: product.key,
          slot: slot ?? undefined,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setServerError(data.error ?? "Etwas ist schiefgelaufen. Bitte erneut versuchen.");
        setSubmitting(false);
        return;
      }
    } catch {
      setServerError("Netzwerkfehler. Bitte erneut versuchen.");
      setSubmitting(false);
      return;
    }

    setSubmitting(false);
    setSubmitted(true);
  }

  if (!pharmacy || !product) return null;

  // --- Bestätigungskarte (nach Vormerkung) ---
  if (submitted) {
    return (
      <div className="mx-auto max-w-xl">
        <div className="rounded-2xl border border-line bg-card p-8 text-center shadow-sm">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent-soft text-2xl text-accent-dark">
            ✓
          </span>
          <h2 className="h-display mt-5 text-2xl font-semibold">Vielen Dank!</h2>
          <p className="mx-auto mt-3 max-w-md text-ink-soft">
            Du erhältst deinen persönlichen <span className="font-medium text-ink">Rabattcode
            für die erste Buchung</span> per E-Mail an{" "}
            <span className="font-medium text-ink">{email}</span>.
          </p>
          <p className="mt-4 text-sm text-muted">
            {product.name} · {pharmacy.name}. Heute wurde nichts berechnet — die Vormerkung
            ist unverbindlich.
          </p>
          <button
            onClick={() => router.push("/")}
            className="mt-6 text-sm font-medium text-accent underline-offset-2 hover:underline"
          >
            Zurück zur Startseite
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
      {/* Links: Termin */}
      <div className="flex flex-col gap-6">
        <section className="rounded-2xl border border-line bg-card p-6 shadow-sm">
          <h2 className="text-lg font-semibold">Wunschtermin (optional)</h2>
          <p className="mt-1 text-sm text-muted">
            Wann passt dir die Blutabnahme bei {pharmacy.name}?
          </p>

          <div className="mt-4">
            <p className="mb-2 text-sm font-medium">Tag</p>
            <div className="flex flex-wrap gap-2">
              {days.map((d) => (
                <button key={d.value} onClick={() => setDay(d.value)} className={chip(day === d.value)}>
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5">
            <p className="mb-2 text-sm font-medium">Uhrzeit</p>
            <div className="flex flex-wrap gap-2">
              {TIMES.map((t) => (
                <button key={t} onClick={() => setTime(t)} className={chip(time === t)}>
                  {t}
                </button>
              ))}
            </div>
          </div>
        </section>

        <ul className="grid gap-3 sm:grid-cols-3">
          {[
            { t: "Unverbindlich", d: "keine Zahlung heute" },
            { t: "10% Rabattcode", d: "für die erste Buchung" },
            { t: "Ergebnisse", d: "in 24h in der App" },
          ].map((x) => (
            <li key={x.t} className="rounded-2xl border border-line bg-card p-4 text-sm">
              <span className="block font-medium">{x.t}</span>
              <span className="text-muted">{x.d}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Rechts: Vormerkung (sticky) */}
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-2xl border border-line bg-card p-6 shadow-sm">
          <h2 className="text-lg font-semibold">Deine Vormerkung</h2>

          <dl className="mt-4 flex flex-col gap-3 text-sm">
            <Row
              label="Leistung"
              value={product.name}
              sub={
                membership
                  ? "Start-Scan (120+ Biomarker) + Re-Check nach 6 Monaten"
                  : `${product.biomarkers}+ Biomarker`
              }
            />
            <Row label="Apotheke" value={pharmacy.name} sub={`${pharmacy.street}, ${pharmacy.plz} Berlin`} />
            <Row
              label="Termin"
              value={
                day && time
                  ? `${days.find((d) => d.value === day)?.label} um ${time}`
                  : "Wird mit der Apotheke abgestimmt"
              }
            />
          </dl>

          <div className="my-5 border-t border-line" />

          <div className="flex items-baseline justify-between">
            <span className="text-sm text-muted">Heute zu zahlen</span>
            <span className="text-2xl font-semibold tracking-tight">0 €</span>
          </div>
          <p className="mt-1 text-xs text-muted">
            {membership ? `Mitgliedschaft ${formatEuro(product.price)}/Jahr` : `${product.name} ${formatEuro(product.price)}`}{" "}
            — mit Vormerkung sicherst du dir 10 % Rabatt auf die erste Buchung.
          </p>

          {/* Vormerk-Formular */}
          <div className="mt-5 flex flex-col gap-3">
            <div>
              <input
                type="text"
                autoComplete="name"
                placeholder="Vor- und Nachname"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-line bg-cream px-4 py-3 text-base outline-none focus:border-accent"
              />
              {errors.name && <p className="mt-1 text-sm text-warn">{errors.name}</p>}
            </div>
            <div>
              <input
                type="email"
                autoComplete="email"
                placeholder="du@beispiel.de"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-line bg-cream px-4 py-3 text-base outline-none focus:border-accent"
              />
              {errors.email && <p className="mt-1 text-sm text-warn">{errors.email}</p>}
            </div>
            <label className="flex items-start gap-3 text-sm text-muted">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-1 h-4 w-4 accent-[var(--color-accent)]"
              />
              <span>
                Ich möchte den Rabattcode erhalten und stimme der Verarbeitung meiner Daten
                gemäß{" "}
                <a href="/datenschutz" className="underline hover:text-ink">
                  Datenschutz
                </a>{" "}
                zu.
              </span>
            </label>
            {errors.consent && <p className="-mt-1 text-sm text-warn">{errors.consent}</p>}
          </div>

          {serverError && <p className="mt-3 text-sm text-warn">{serverError}</p>}

          <Button size="lg" onClick={handleReserve} disabled={submitting} className="mt-4 w-full">
            {submitting ? "Wird vorgemerkt…" : "Test unverbindlich vormerken – 10% Rabatt sichern"}
          </Button>

          <p className="mt-3 text-center text-xs text-muted">
            Unverbindlich · keine Zahlung · jederzeit widerrufbar
          </p>
          <button
            onClick={() => router.push("/test")}
            className="mt-2 w-full text-center text-xs text-muted underline-offset-2 hover:underline"
          >
            Auswahl ändern
          </button>
        </div>
      </aside>
    </div>
  );
}

function Row({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted">{label}</dt>
      <dd className="text-right font-medium">
        {value}
        {sub && <span className="block text-xs font-normal text-muted">{sub}</span>}
      </dd>
    </div>
  );
}

function chip(active: boolean) {
  return [
    "rounded-full px-4 py-2 text-sm transition-colors",
    active ? "bg-ink text-cream" : "bg-cream-200 text-ink hover:bg-mint",
  ].join(" ");
}
