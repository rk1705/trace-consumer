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
              Trace
              <br />
              Ryan Kollat
              <br />
              [Straße &amp; Hausnummer]
              <br />
              [PLZ Ort]
            </p>
            <p>
              <strong>Vertreten durch:</strong> Ryan Kollat
            </p>
            <p>
              <strong>Kontakt:</strong>{" "}
              <a href="mailto:ryan@trace.health" className="underline hover:text-ink">
                ryan@trace.health
              </a>
            </p>
            <p>
              <strong>Verantwortlich i. S. d. § 18 Abs. 2 MStV:</strong> Ryan Kollat (Anschrift
              wie oben)
            </p>
            <p className="text-sm text-muted">
              Hinweis: Die vollständige Anschrift (sowie ggf. Rechtsform, Registereintrag und
              USt-IdNr.) wird vor der Live-Schaltung ergänzt.
            </p>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
