// Consent-Status (TTDSG/DSGVO) als kleiner External Store. Der Meta-Pixel ist
// einwilligungspflichtig und wird erst nach aktiver Zustimmung geladen
// (siehe lib/pixel.ts). Der Store erlaubt SSR-sicheres Lesen via
// useSyncExternalStore (kein setState-im-Effect, kein Hydration-Mismatch).

const KEY = "trace_consent_v1";

export type Consent = "granted" | "denied";

const listeners = new Set<() => void>();

function read(): Consent | null {
  if (typeof window === "undefined") return null;
  const v = window.localStorage.getItem(KEY);
  return v === "granted" || v === "denied" ? v : null;
}

export function getConsent(): Consent | null {
  return read();
}

export function setConsent(value: Consent): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(KEY, value);
  listeners.forEach((l) => l());
}

// Widerruf: Einwilligung zurücksetzen (Banner erscheint erneut).
export function resetConsent(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(KEY);
  listeners.forEach((l) => l());
}

// --- External-Store-Anbindung (für useSyncExternalStore) ---
export function subscribeConsent(cb: () => void): () => void {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}
export function getConsentSnapshot(): Consent | null {
  return read();
}
export function getConsentServerSnapshot(): Consent | null {
  return null;
}
