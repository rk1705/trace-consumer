export type ProductKind = "membership" | "oneoff";

export type Product = {
  key: string;
  name: string;
  price: number; // EUR
  biomarkers: number;
  tagline: string;
  highlights: string[];
  kind: ProductKind;
  recommended?: boolean;
  /** Preis-Einheit für die Anzeige, z. B. "/ Jahr" oder "einmalig". */
  unit?: string;
  /** Monatlicher Vergleichswert (nur Mitgliedschaft), z. B. 30. */
  monthly?: number;
  /** Tages-Vergleichswert (nur Mitgliedschaft), z. B. 1 — der stärkere Anker. */
  perDay?: number;
  /** Ehrlicher Wert-Anker, z. B. "Zwei Einzel-Checks kosten 498 €." */
  anchor?: string;
  /** Badge-Text (überschreibt den Default "Beliebt"). */
  badge?: string;
};

// Mitglieder-Rabatt auf jeden zusätzlichen Test im Jahr.
export const MEMBER_DISCOUNT = 0.2;
export const MEMBERSHIP_KEY = "membership";

// Die Mitgliedschaft ist das Hauptprodukt (Held & Default). Die Einzel-Checks
// bleiben als bewusster Downsell/Decoy — sie ankern den Wert der Mitgliedschaft.
export const PRODUCTS: Product[] = [
  {
    key: MEMBERSHIP_KEY,
    name: "Trace Mitgliedschaft",
    price: 365,
    monthly: 30,
    perDay: 1,
    biomarkers: 120,
    kind: "membership",
    recommended: true,
    unit: "/ Jahr",
    badge: "Das ganze Bild",
    tagline: "Dein Körper im Verlauf — nicht als Momentaufnahme.",
    anchor: "Zwei Einzel-Checks kosten 498 €.",
    highlights: [
      "Großer Start-Scan: 120+ Biomarker — die volle Tiefe",
      "Re-Check nach 6 Monaten — du misst den Verlauf, nicht einen Moment",
      "−20 % auf jeden weiteren Test im Jahr",
      "Alle Werte in der App, ärztlich eingeordnet",
      "Jederzeit kündbar — kein Risiko",
    ],
  },
  {
    key: "basis",
    name: "Basis-Check",
    price: 49,
    biomarkers: 25,
    kind: "oneoff",
    tagline: "Der schnelle Überblick — einmalig",
    highlights: [
      "25 Biomarker (Blutbild, Eisen, Vitamin D)",
      "Ergebnisse in der App in 24h",
      "Klare Einordnung — was ist auffällig?",
    ],
  },
  {
    key: "full-check",
    name: "Full-Check Scan",
    price: 150,
    biomarkers: 90,
    kind: "oneoff",
    tagline: "Der komplette Scan — einmalig",
    highlights: [
      "90+ Biomarker: Herz, Stoffwechsel, Leber, Niere, Schilddrüse",
      "Vitamine, Mineralien & Entzündungswerte",
      "Personalisierte Empfehlungen in der App",
      "Ergebnisse in 24h",
    ],
  },
  {
    key: "performance",
    name: "Performance-Check",
    price: 249,
    biomarkers: 120,
    kind: "oneoff",
    tagline: "Maximale Tiefe inkl. Hormone — einmalig",
    highlights: [
      "120+ Biomarker inkl. Hormonprofil",
      "Stress-, Schlaf- & Leistungsmarker",
      "Ärztlicher Kommentar zu deinen Werten",
      "Ergebnisse in 24h",
    ],
  },
];

export const DEFAULT_PRODUCT_KEY = MEMBERSHIP_KEY;

export const MEMBERSHIP = PRODUCTS.find((p) => p.key === MEMBERSHIP_KEY)!;
export const ONE_OFFS = PRODUCTS.filter((p) => p.kind === "oneoff");

export function getProduct(key: string): Product | undefined {
  return PRODUCTS.find((p) => p.key === key);
}

export function isMembership(key: string | null | undefined): boolean {
  return key === MEMBERSHIP_KEY;
}

export function formatEuro(price: number): string {
  return `${price.toLocaleString("de-DE")} €`;
}

/** Mitglieder-Preis (−20 %), auf den Euro gerundet. */
export function memberPrice(price: number): number {
  return Math.round(price * (1 - MEMBER_DISCOUNT));
}

// Biomarker-Kategorien für die Landing-Page ("Was wird gemessen").
// Repräsentativer Auszug aus über 120 Biomarkern (keine vollständige Liste).
export const BIOMARKER_CATEGORIES = [
  {
    icon: "❤️",
    name: "Herz & Kreislauf",
    markers: ["Gesamtcholesterin", "LDL", "HDL", "Triglyceride", "Lipoprotein(a)"],
  },
  {
    icon: "🔥",
    name: "Stoffwechsel & Zucker",
    markers: ["Glukose", "HbA1c", "Insulin", "Harnsäure"],
  },
  {
    icon: "🛡️",
    name: "Blutbild & Entzündung",
    markers: ["Großes Blutbild", "CRP", "Ferritin", "Leukozyten"],
  },
  {
    icon: "🫀",
    name: "Leber & Niere",
    markers: ["GOT (AST)", "GPT (ALT)", "Gamma-GT", "Kreatinin", "eGFR"],
  },
  {
    icon: "⚡",
    name: "Schilddrüse & Hormone",
    markers: ["TSH", "fT3", "fT4", "Testosteron / Östradiol"],
  },
  {
    icon: "🌿",
    name: "Vitamine & Mineralien",
    markers: ["Vitamin D", "Vitamin B12", "Folsäure", "Magnesium", "Zink"],
  },
];
