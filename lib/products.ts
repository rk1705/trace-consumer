export type Product = {
  key: string;
  name: string;
  price: number; // EUR
  biomarkers: number;
  tagline: string;
  highlights: string[];
  recommended?: boolean;
};

// Der Full-Check Scan ist das Hauptprodukt (Preis-Anker 150 €). Basis & Performance
// geben zusätzlich ein Signal zur Preissensitivität.
export const PRODUCTS: Product[] = [
  {
    key: "basis",
    name: "Basis-Check",
    price: 49,
    biomarkers: 25,
    tagline: "Der schnelle Gesundheits-Überblick",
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
    tagline: "Dein kompletter Gesundheits-Scan",
    recommended: true,
    highlights: [
      "90+ Biomarker: Herz, Stoffwechsel, Leber, Niere, Schilddrüse",
      "Vitamine, Mineralien & Entzündungswerte",
      "Personalisierte Empfehlungen in der App",
      "Ergebnisse in 24h, Vergleich über die Zeit",
    ],
  },
  {
    key: "performance",
    name: "Performance-Check",
    price: 249,
    biomarkers: 120,
    tagline: "Maximale Tiefe inkl. Hormone",
    highlights: [
      "120+ Biomarker inkl. Hormonprofil",
      "Stress-, Schlaf- & Leistungsmarker",
      "Ärztlicher Kommentar zu deinen Werten",
      "Ergebnisse in 24h",
    ],
  },
];

export const DEFAULT_PRODUCT_KEY = "full-check";

export function getProduct(key: string): Product | undefined {
  return PRODUCTS.find((p) => p.key === key);
}

export function formatEuro(price: number): string {
  return `${price.toLocaleString("de-DE")} €`;
}

// Biomarker-Kategorien für die Landing-Page ("Was wird gemessen").
export const BIOMARKER_CATEGORIES = [
  { icon: "❤️", name: "Herz & Kreislauf", desc: "Cholesterin, LDL/HDL, Triglyceride" },
  { icon: "🔥", name: "Stoffwechsel", desc: "Blutzucker, HbA1c, Insulinresistenz" },
  { icon: "🛡️", name: "Immunsystem", desc: "Blutbild, Entzündungswerte (CRP)" },
  { icon: "🫀", name: "Leber & Niere", desc: "GOT, GPT, Kreatinin, Harnsäure" },
  { icon: "⚡", name: "Schilddrüse", desc: "TSH, fT3, fT4" },
  { icon: "🌿", name: "Vitamine & Mineralien", desc: "Vitamin D, B12, Ferritin, Magnesium" },
];
