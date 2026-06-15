import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Analytics } from "@/components/Analytics";
import { ConsentBanner } from "@/components/ConsentBanner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Trace.health — Die tiefste Ebene deiner Gesundheit",
    template: "%s · Trace.health",
  },
  description:
    "Dein Wearable misst die Oberfläche. Trace misst dein Blut: 120+ Biomarker, Start-Scan + Re-Check nach 6 Monaten — in deiner Apotheke. 365 €/Jahr, jederzeit kündbar.",
  metadataBase: new URL("https://trace.health"),
  openGraph: {
    title: "Trace.health — Die tiefste Ebene deiner Gesundheit",
    description:
      "Dein Wearable kennt deinen Puls. Trace kennt deinen Körper — 120+ Biomarker im Verlauf, in deiner Apotheke. Für nur 1 €/Tag.",
    type: "website",
    locale: "de_DE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-cream text-ink">
        <Analytics />
        {children}
        <ConsentBanner />
      </body>
    </html>
  );
}
