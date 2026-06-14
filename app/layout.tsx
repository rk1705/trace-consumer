import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Analytics } from "@/components/Analytics";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Trace.health — Dein kompletter Gesundheits-Check in deiner Apotheke",
    template: "%s · Trace.health",
  },
  description:
    "Blutabnahme in deiner Apotheke um die Ecke. 90+ Biomarker, Ergebnisse in 24h in der App. Jetzt Apotheke in Berlin finden.",
  metadataBase: new URL("https://trace.health"),
  openGraph: {
    title: "Trace.health — Gesundheits-Check in deiner Apotheke",
    description:
      "Blutabnahme in deiner Apotheke um die Ecke. 90+ Biomarker, Ergebnisse in 24h.",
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
      </body>
    </html>
  );
}
