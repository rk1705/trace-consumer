"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { getProduct, DEFAULT_PRODUCT_KEY, formatEuro, isMembership } from "@/lib/products";
import { useFunnel } from "@/lib/store";
import { track } from "@/lib/track";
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

export function CheckoutClient() {
  const router = useRouter();
  const { pharmacy, testKey, slot, setSlot } = useFunnel();
  const product = getProduct(testKey ?? DEFAULT_PRODUCT_KEY);
  const [submitting, setSubmitting] = useState(false);
  const [day, setDay] = useState<string>("");
  const [time, setTime] = useState<string>("");

  const days = useMemo(() => nextDays(6), []);
  const membership = isMembership(product?.key);

  // Ohne Apotheke/Test zurück in den Funnel.
  useEffect(() => {
    if (!pharmacy) router.replace("/apotheke");
    else if (!testKey) router.replace("/test");
  }, [pharmacy, testKey, router]);

  useEffect(() => {
    if (pharmacy && product) {
      track("CHECKOUT_VIEWED", {
        pharmacyId: pharmacy.id,
        testKey: product.key,
        price: product.price,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const composed = day && time ? `${day} ${time}` : null;
    setSlot(composed);
  }, [day, time, setSlot]);

  async function handlePay() {
    if (!pharmacy || !product) return;
    setSubmitting(true);
    // Zentrale Conversion-Metrik.
    await track("PAYMENT_CLICKED", {
      pharmacyId: pharmacy.id,
      pharmacyName: pharmacy.name,
      district: pharmacy.district,
      testKey: product.key,
      price: product.price,
      slot: slot ?? null,
    });
    router.push("/fast-geschafft");
  }

  if (!pharmacy || !product) return null;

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
                <button
                  key={d.value}
                  onClick={() => setDay(d.value)}
                  className={chip(day === d.value)}
                >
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
            { t: "Blutabnahme", d: "in deiner Apotheke" },
            { t: "Ergebnisse", d: "in 24h in der App" },
            { t: "Storno", d: "kostenlos bis 24h vorher" },
          ].map((x) => (
            <li key={x.t} className="rounded-2xl border border-line bg-card p-4 text-sm">
              <span className="block font-medium">{x.t}</span>
              <span className="text-muted">{x.d}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Rechts: Bestellübersicht (sticky) */}
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-2xl border border-line bg-card p-6 shadow-sm">
          <h2 className="text-lg font-semibold">Deine Bestellung</h2>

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
            <span className="text-sm text-muted">{membership ? "Mitgliedschaft" : "Gesamt"}</span>
            <span className="flex items-baseline gap-1">
              <span className="text-2xl font-semibold tracking-tight">
                {formatEuro(product.price)}
              </span>
              {membership && product.unit && (
                <span className="text-sm text-muted">{product.unit}</span>
              )}
            </span>
          </div>
          {membership && product.monthly && (
            <p className="mt-1 text-right text-xs text-muted">
              entspricht {formatEuro(product.monthly)} / Monat · jährlich abgerechnet
            </p>
          )}

          <Button
            size="lg"
            onClick={handlePay}
            disabled={submitting}
            className="mt-5 w-full"
          >
            {submitting
              ? "Wird verarbeitet…"
              : membership
                ? `Jetzt Mitglied werden (${formatEuro(product.price)}/Jahr)`
                : `Jetzt kostenpflichtig bestellen (${formatEuro(product.price)})`}
          </Button>

          <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted">
            <LockIcon /> {membership ? "Jederzeit kündbar · SSL-verschlüsselt" : "Sichere Bezahlung · SSL-verschlüsselt"}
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
    active
      ? "bg-ink text-cream"
      : "bg-cream-200 text-ink hover:bg-mint",
  ].join(" ");
}

function LockIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="4" y="10" width="16" height="11" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="M8 10V7a4 4 0 1 1 8 0v3" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}
