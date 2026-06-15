"use client";

import { useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  setConsent,
  subscribeConsent,
  getConsentSnapshot,
  getConsentServerSnapshot,
} from "@/lib/consent";
import { loadPixel } from "@/lib/pixel";

// DSGVO/TTDSG-Consent-Banner. Steuert das Laden des Meta-Pixels:
// Der Pixel wird ERST nach aktivem "Akzeptieren" geladen, vorher nicht.
export function ConsentBanner() {
  const consent = useSyncExternalStore(
    subscribeConsent,
    getConsentSnapshot,
    getConsentServerSnapshot,
  );

  // Pixel laden, sobald (bzw. solange) die Einwilligung vorliegt.
  useEffect(() => {
    if (consent === "granted") loadPixel();
  }, [consent]);

  if (consent !== null) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-card/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-ink-soft">
          Wir nutzen Cookies und den Meta-Pixel, um die Wirksamkeit unserer Werbung zu
          messen. Der Pixel wird <span className="font-medium text-ink">nur mit deiner
          Einwilligung</span> geladen. Mehr in der{" "}
          <Link href="/datenschutz" className="underline hover:text-ink">
            Datenschutzerklärung
          </Link>
          .
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            onClick={() => setConsent("denied")}
            className="rounded-full border border-line px-4 py-2 text-sm font-medium text-ink-soft hover:border-ink/30"
          >
            Nur notwendige
          </button>
          <button
            onClick={() => setConsent("granted")}
            className="rounded-full bg-accent px-5 py-2 text-sm font-semibold text-cream hover:bg-accent-dark"
          >
            Akzeptieren
          </button>
        </div>
      </div>
    </div>
  );
}
