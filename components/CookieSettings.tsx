"use client";

import { resetConsent } from "@/lib/consent";

// Widerruf der Cookie-/Pixel-Einwilligung. Setzt den Consent zurück und lädt
// die Seite neu, sodass das Consent-Banner erneut erscheint.
export function CookieSettingsLink() {
  function handle() {
    resetConsent();
    window.location.reload();
  }
  return (
    <button type="button" onClick={handle} className="text-left hover:text-ink">
      Cookie-Einstellungen
    </button>
  );
}
