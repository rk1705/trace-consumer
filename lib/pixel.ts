// =====================================================================
//  Meta-Pixel-Layer — consent-gated.
//
//  Der Pixel wird NICHT beim Seitenladen geladen, sondern ERST nachdem
//  der Nutzer im Consent-Banner zugestimmt hat (loadPixel). Events, die
//  vor der Zustimmung ausgelöst werden, werden gepuffert und nach dem
//  Laden nachgefeuert — vor der Zustimmung geht nichts an Meta.
//
//  Event-Abbildung (jeweils an die echte Nutzeraktion gekoppelt):
//    PageView         -> beim Laden des Pixels (nach Consent)
//    ViewContent      -> Panel-Übersicht (/test) geladen
//    AddToCart        -> Panel ausgewählt (content_name + value)
//    InitiateCheckout -> Checkout-/Buchungsseite (/bestellen) erreicht
//    Lead             -> finaler Button geklickt (Vormerkung)
// =====================================================================

export const PIXEL_ID = "775226762269902";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

type Params = Record<string, unknown>;

let loaded = false;
const queue: Array<[string, Params]> = [];

/** Lädt den Meta-Pixel (offizielles Snippet) und feuert PageView. Idempotent. */
export function loadPixel(): void {
  if (loaded || typeof window === "undefined") return;
  if (!window.fbq) {
    const s = document.createElement("script");
    s.async = true;
    // Offizielles Meta-Pixel-Snippet als Inline-Script (kein TS-Typing nötig).
    s.innerHTML =
      "!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?" +
      "n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;" +
      "n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;" +
      "t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window," +
      "document,'script','https://connect.facebook.net/en_US/fbevents.js');" +
      `fbq('init','${PIXEL_ID}');fbq('track','PageView');`;
    document.head.appendChild(s);
  }
  loaded = true;
  // Gepufferte Funnel-Events nachfeuern.
  while (queue.length) {
    const [event, params] = queue.shift()!;
    send(event, params);
  }
}

function send(event: string, params: Params): void {
  if (typeof window !== "undefined" && typeof window.fbq === "function") {
    window.fbq("track", event, params);
  }
}

/** Feuert ein Pixel-Event — oder puffert es, falls noch keine Einwilligung vorliegt. */
function pixelTrack(event: string, params: Params = {}): void {
  if (typeof window === "undefined") return;
  if (loaded) send(event, params);
  else queue.push([event, params]);
}

export const pixel = {
  viewContent: (name = "Panel-Übersicht") =>
    pixelTrack("ViewContent", { content_name: name, content_category: "panels" }),
  addToCart: (name: string, price: number, key: string) =>
    pixelTrack("AddToCart", {
      content_name: name,
      content_ids: [key],
      content_type: "product",
      value: price,
      currency: "EUR",
    }),
  initiateCheckout: (name?: string, price?: number) =>
    pixelTrack("InitiateCheckout", {
      content_name: name,
      value: price,
      currency: "EUR",
      num_items: 1,
    }),
  lead: (name: string, price: number, key: string) =>
    pixelTrack("Lead", {
      content_name: name,
      content_ids: [key],
      value: price,
      currency: "EUR",
    }),
};
