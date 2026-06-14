"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { PRODUCTS, DEFAULT_PRODUCT_KEY, formatEuro } from "@/lib/products";
import { useFunnel } from "@/lib/store";
import { track } from "@/lib/track";
import { Button } from "./Button";

export function ProductSelector() {
  const router = useRouter();
  const { pharmacy, testKey, setTestKey } = useFunnel();

  // Ohne gewählte Apotheke zurück zu Schritt 1.
  useEffect(() => {
    if (!pharmacy) router.replace("/apotheke");
  }, [pharmacy, router]);

  // Standardauswahl: Full-Check Scan.
  useEffect(() => {
    if (!testKey) setTestKey(DEFAULT_PRODUCT_KEY);
  }, [testKey, setTestKey]);

  function handleSelect(key: string) {
    setTestKey(key);
    track("TEST_SELECTED", { testKey: key, pharmacyId: pharmacy?.id });
  }

  function handleContinue() {
    router.push("/bestellen");
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="grid gap-4 md:grid-cols-3">
        {PRODUCTS.map((p) => {
          const active = (testKey ?? DEFAULT_PRODUCT_KEY) === p.key;
          return (
            <button
              key={p.key}
              onClick={() => handleSelect(p.key)}
              className={[
                "relative flex flex-col gap-4 rounded-2xl border p-6 text-left transition-all",
                active
                  ? "border-accent bg-card shadow-md ring-2 ring-accent"
                  : "border-line bg-card hover:border-accent/50",
              ].join(" ")}
            >
              {p.recommended && (
                <span className="absolute -top-3 left-6 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-cream">
                  Beliebt
                </span>
              )}
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-semibold">{p.name}</h3>
                  <p className="text-sm text-muted">{p.tagline}</p>
                </div>
                <span
                  className={[
                    "mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full border",
                    active ? "border-accent bg-accent text-cream" : "border-line",
                  ].join(" ")}
                  aria-hidden
                >
                  {active && (
                    <svg width="12" height="12" viewBox="0 0 20 20" fill="none">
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
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-semibold tracking-tight">
                  {formatEuro(p.price)}
                </span>
                <span className="text-sm text-muted">einmalig</span>
              </div>
              <ul className="flex flex-col gap-2">
                {p.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm text-ink-soft">
                    <span className="mt-1 text-accent">•</span>
                    {h}
                  </li>
                ))}
              </ul>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col items-center gap-3">
        <Button size="lg" onClick={handleContinue} className="w-full sm:w-auto">
          Weiter zur Bestellung →
        </Button>
        <p className="text-xs text-muted">
          Apotheke: {pharmacy?.name ?? "—"} · jederzeit änderbar
        </p>
      </div>
    </div>
  );
}
