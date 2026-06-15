"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  MEMBERSHIP,
  ONE_OFFS,
  DEFAULT_PRODUCT_KEY,
  formatEuro,
  memberPrice,
  isMembership,
  getProduct,
  type Product,
} from "@/lib/products";
import { useFunnel } from "@/lib/store";
import { track } from "@/lib/track";
import { pixel } from "@/lib/pixel";
import { Button } from "./Button";

export function ProductSelector() {
  const router = useRouter();
  const { pharmacy, testKey, setTestKey } = useFunnel();
  const selected = testKey ?? DEFAULT_PRODUCT_KEY;

  // Ohne gewählte Apotheke zurück zu Schritt 1.
  useEffect(() => {
    if (!pharmacy) router.replace("/apotheke");
  }, [pharmacy, router]);

  // Standardauswahl: Mitgliedschaft.
  useEffect(() => {
    if (!testKey) setTestKey(DEFAULT_PRODUCT_KEY);
  }, [testKey, setTestKey]);

  // Meta-Pixel: ViewContent beim Laden der Panel-Übersicht (einmalig).
  useEffect(() => {
    pixel.viewContent("Panel-Übersicht");
  }, []);

  function handleSelect(key: string) {
    setTestKey(key);
    track("TEST_SELECTED", { testKey: key, pharmacyId: pharmacy?.id });
    // Meta-Pixel: AddToCart mit Panelname + Preis.
    const p = getProduct(key);
    if (p) pixel.addToCart(p.name, p.price, p.key);
  }

  function handleContinue() {
    router.push("/bestellen");
  }

  return (
    <div className="flex flex-col gap-8">
      {/* Held: Mitgliedschaft */}
      <MembershipCard active={isMembership(selected)} onSelect={() => handleSelect(MEMBERSHIP.key)} />

      {/* Downsell: Einzel-Checks */}
      <div>
        <div className="flex items-baseline justify-between">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">
            Lieber erst einmal reinschnuppern?
          </h3>
          <span className="text-xs text-muted">Als Mitglied −20 %</span>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {ONE_OFFS.map((p) => (
            <OneOffCard
              key={p.key}
              product={p}
              active={selected === p.key}
              onSelect={() => handleSelect(p.key)}
            />
          ))}
        </div>
      </div>

      <div className="flex flex-col items-center gap-3">
        <Button size="lg" onClick={handleContinue} className="w-full sm:w-auto">
          {isMembership(selected) ? "Weiter — Mitglied werden →" : "Weiter zur Bestellung →"}
        </Button>
        <p className="text-xs text-muted">
          Apotheke: {pharmacy?.name ?? "—"} · jederzeit änderbar
        </p>
      </div>
    </div>
  );
}

function MembershipCard({ active, onSelect }: { active: boolean; onSelect: () => void }) {
  const p = MEMBERSHIP;
  return (
    <button
      onClick={onSelect}
      aria-pressed={active}
      className={[
        "relative w-full overflow-hidden rounded-[1.75rem] border p-7 text-left transition-all sm:p-8",
        active
          ? "border-accent bg-card shadow-lg ring-2 ring-accent"
          : "border-line bg-card hover:border-accent/60",
      ].join(" ")}
    >
      <div className="absolute -right-16 -top-16 -z-0 h-56 w-56 rounded-full bg-mint/40 blur-2xl" />
      <div className="relative grid gap-7 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-cream">
              {p.badge ?? "Empfohlen"}
            </span>
            <SelectMark active={active} />
          </div>
          <h3 className="h-display mt-4 text-2xl font-semibold sm:text-3xl">{p.name}</h3>
          <p className="mt-1 text-ink-soft">{p.tagline}</p>
          <ul className="mt-5 flex flex-col gap-2.5">
            {p.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2.5 text-sm text-ink-soft">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-dark">
                  ✓
                </span>
                {h}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl bg-cream-200/70 p-6">
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-semibold tracking-tight">{formatEuro(p.price)}</span>
            <span className="text-sm text-muted">{p.unit}</span>
          </div>
          {p.perDay && (
            <p className="mt-1 text-sm font-medium text-accent-dark">
              das sind nur {formatEuro(p.perDay)} pro Tag
            </p>
          )}
          {p.anchor && <p className="mt-3 text-xs text-muted">{p.anchor}</p>}
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-card px-3 py-2.5 text-xs text-ink-soft">
            <span aria-hidden>↻</span> Jederzeit kündbar. Kein Risiko.
          </div>
        </div>
      </div>
    </button>
  );
}

function OneOffCard({
  product: p,
  active,
  onSelect,
}: {
  product: Product;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      onClick={onSelect}
      aria-pressed={active}
      className={[
        "relative flex flex-col gap-3 rounded-2xl border p-5 text-left transition-all",
        active ? "border-accent bg-card shadow-md ring-2 ring-accent" : "border-line bg-card hover:border-accent/50",
      ].join(" ")}
    >
      <div className="flex items-start justify-between">
        <div>
          <h4 className="font-semibold">{p.name}</h4>
          <p className="text-xs text-muted">{p.tagline}</p>
        </div>
        <SelectMark active={active} small />
      </div>
      <div className="flex items-baseline gap-1.5">
        <span className="text-2xl font-semibold tracking-tight">{formatEuro(p.price)}</span>
        <span className="text-xs text-muted">einmalig</span>
      </div>
      <p className="text-xs text-accent-dark">als Mitglied {formatEuro(memberPrice(p.price))}</p>
    </button>
  );
}

function SelectMark({ active, small }: { active: boolean; small?: boolean }) {
  const size = small ? "h-5 w-5" : "h-6 w-6";
  return (
    <span
      className={[
        size,
        "grid shrink-0 place-items-center rounded-full border",
        active ? "border-accent bg-accent text-cream" : "border-line",
      ].join(" ")}
      aria-hidden
    >
      {active && (
        <svg width="13" height="13" viewBox="0 0 20 20" fill="none">
          <path
            d="M5 10.5l3 3 7-7"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </span>
  );
}
