import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = { title: "Impressum" };

export default function ImpressumPage() {
  return (
    <>
      <SiteHeader showCta={false} />
      <main className="flex-1">
        <article className="mx-auto max-w-2xl px-5 py-16">
          <h1 className="h-display text-3xl font-semibold">Impressum</h1>
          <div className="mt-6 space-y-4 text-ink-soft">
            <p>Angaben gemäß § 5 DDG (Digitale-Dienste-Gesetz).</p>
            <p>
              {/* TODO: vor Live-Schaltung mit echten Angaben ersetzen */}
              Trace.health (Projektname)
              <br />
              [Firmenname / Rechtsform]
              <br />
              [Straße &amp; Hausnummer]
              <br />
              [PLZ Ort]
            </p>
            <p>
              <strong>Vertreten durch:</strong> [Geschäftsführer:in]
            </p>
            <p>
              <strong>Kontakt:</strong> [E-Mail-Adresse]
            </p>
            <p>
              <strong>Registereintrag:</strong> [Amtsgericht, HRB-Nummer]
            </p>
            <p>
              <strong>USt-IdNr.:</strong> [falls vorhanden]
            </p>
            <p className="text-sm text-muted">
              Hinweis: Dies ist ein Markttest. Bitte vor Live-Schaltung durch
              vollständige, rechtskonforme Angaben ersetzen.
            </p>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
