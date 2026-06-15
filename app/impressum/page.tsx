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

            <h2 className="pt-2 text-lg font-semibold text-ink">Diensteanbieter</h2>
            <p>
              RecruSo GmbH
              <br />
              Im Vogelsang 2
              <br />
              74348 Lauffen am Neckar
              <br />
              Deutschland
            </p>
            <p>
              <strong>Vertreten durch:</strong> Geschäftsführer Ryan Kollat
              <br />
              <strong>Registergericht:</strong> Amtsgericht Stuttgart
              <br />
              <strong>Registernummer:</strong> HRB 791920
            </p>

            <h2 className="pt-2 text-lg font-semibold text-ink">Kontakt</h2>
            <p>
              E-Mail:{" "}
              <a href="mailto:kontakt@trace.health" className="underline hover:text-ink">
                kontakt@trace.health
              </a>
              <br />
              Telefon:{" "}
              <a href="tel:+4917643753058" className="underline hover:text-ink">
                0176 4375 3058
              </a>
            </p>

            <h2 className="pt-2 text-lg font-semibold text-ink">
              Verantwortlich i. S. d. § 18 Abs. 2 MStV
            </h2>
            <p>Ryan Kollat, Anschrift wie oben.</p>

            <h2 className="pt-2 text-lg font-semibold text-ink">Hinweis zur Marke „Trace“</h2>
            <p>
              „Trace“ ist ein Projekt der RecruSo GmbH. Die Website wird unter der Domain
              trace.health betrieben.
            </p>

            <h2 className="pt-2 text-lg font-semibold text-ink">EU-Streitschlichtung</h2>
            <p>
              Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS)
              bereit:{" "}
              <a
                href="https://ec.europa.eu/consumers/odr/"
                target="_blank"
                rel="noopener"
                className="underline hover:text-ink"
              >
                https://ec.europa.eu/consumers/odr/
              </a>
              . Wir sind nicht verpflichtet und nicht bereit, an einem Streitbeilegungsverfahren
              vor einer Verbraucherschlichtungsstelle teilzunehmen.
            </p>

            <h2 className="pt-2 text-lg font-semibold text-ink">Haftung für Inhalte</h2>
            <p>
              Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach den
              allgemeinen Gesetzen verantwortlich. Die dargestellten Abläufe, Konditionen und
              Beträge sind Planungsstand eines im Aufbau befindlichen Vorhabens; Modellrechnungen
              sind als Annahmen gekennzeichnet und stellen keine Zusicherung dar. Die Inhalte
              ersetzen keine Rechts-, Steuer- oder medizinische Beratung.
            </p>

            <h2 className="pt-2 text-lg font-semibold text-ink">Haftung für Links</h2>
            <p>
              Unser Angebot enthält ggf. Links zu externen Websites Dritter, auf deren Inhalte
              wir keinen Einfluss haben. Für diese fremden Inhalte können wir keine Gewähr
              übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter
              oder Betreiber verantwortlich.
            </p>

            <h2 className="pt-2 text-lg font-semibold text-ink">Urheberrecht</h2>
            <p>
              Die durch den Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten
              unterliegen dem deutschen Urheberrecht. Beiträge Dritter sind als solche
              gekennzeichnet.
            </p>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
