// Client-seitiges Event-Tracking. Schreibt über /api/track in die DB
// (Session-Cookie + UTM-Attribution werden serverseitig gesetzt).

export type TrackType =
  | "PAGE_VIEW"
  | "PHARMACY_SELECTED"
  | "TEST_SELECTED"
  | "CHECKOUT_VIEWED"
  | "PAYMENT_CLICKED"
  | "EMAIL_SUBMITTED";

const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;

type Utm = Partial<Record<(typeof UTM_KEYS)[number], string>>;

const UTM_STORAGE_KEY = "trace-utm";

/** Beim ersten Landen UTM-Parameter aus der URL persistieren (erste Quelle gewinnt). */
export function captureUtm(): void {
  if (typeof window === "undefined") return;
  const existing = sessionStorage.getItem(UTM_STORAGE_KEY);
  if (existing) return;
  const params = new URLSearchParams(window.location.search);
  const utm: Utm = {};
  for (const key of UTM_KEYS) {
    const value = params.get(key);
    if (value) utm[key] = value;
  }
  sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(utm));
}

function getUtm(): Utm {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(sessionStorage.getItem(UTM_STORAGE_KEY) ?? "{}");
  } catch {
    return {};
  }
}

export async function track(
  type: TrackType,
  metadata: Record<string, unknown> = {},
): Promise<void> {
  if (typeof window === "undefined") return;
  try {
    await fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        type,
        metadata,
        utm: getUtm(),
        path: window.location.pathname,
        referrer: document.referrer || undefined,
      }),
    });
  } catch {
    // Tracking darf den Funnel nie blockieren.
  }
}
