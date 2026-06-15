import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata: Metadata = { title: "Datenschutz" };

export default function DatenschutzPage() {
  return (
    <>
      <SiteHeader showCta={false} />
      <main className="flex-1">
        <article className="mx-auto max-w-2xl px-5 py-16">
          <h1 className="h-display text-3xl font-semibold">Datenschutzerklärung</h1>
          <div className="mt-6 space-y-5 text-ink-soft">
            <p className="text-sm text-muted">
              Hinweis: Vorlage für einen Markttest. Vor Live-Schaltung durch eine
              vollständige, juristisch geprüfte Datenschutzerklärung ersetzen.
            </p>

            <section>
              <h2 className="text-lg font-semibold text-ink">1. Verantwortlicher</h2>
              <p className="mt-2">
                Verantwortlich für die Datenverarbeitung ist der im{" "}
                <a href="/impressum" className="underline">
                  Impressum
                </a>{" "}
                genannte Anbieter.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-ink">
                2. Welche Daten wir verarbeiten
              </h2>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                <li>
                  <strong>Nutzungsdaten:</strong> anonyme Session-Kennung (Cookie), aufgerufene
                  Seiten, ausgewählte Apotheke/Leistung, Herkunfts-/Kampagnenparameter (UTM).
                </li>
                <li>
                  <strong>Kontaktdaten:</strong> deine E-Mail-Adresse, wenn du dich für den
                  Start-Newsletter einträgst.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-ink">3. Zwecke &amp; Rechtsgrundlage</h2>
              <p className="mt-2">
                Die Nutzungsdaten verarbeiten wir zur Reichweiten- und Bedarfsanalyse unseres
                Angebots (Art. 6 Abs. 1 lit. f DSGVO). Deine E-Mail verarbeiten wir auf
                Grundlage deiner Einwilligung (Art. 6 Abs. 1 lit. a DSGVO), um dich über den
                Start zu informieren. Du kannst die Einwilligung jederzeit widerrufen.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-ink">4. Cookies</h2>
              <p className="mt-2">
                Wir setzen ein technisch notwendiges Cookie (<code>tid</code>) zur Zuordnung
                einer anonymen Session. Es enthält keine personenbezogenen Inhalte.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-ink">5. Reichweitenmessung (Meta-Pixel)</h2>
              <p className="mt-2">
                Wir nutzen den Meta-Pixel des Anbieters Meta Platforms Ireland Ltd. (4 Grand
                Canal Square, Dublin, Irland), um den Erfolg unserer Werbeanzeigen zu messen.
                Der Pixel wird <strong>ausschließlich nach deiner aktiven Einwilligung</strong>{" "}
                im Cookie-Banner geladen (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TTDSG). Vor
                der Einwilligung werden keine Daten an Meta übermittelt.
              </p>
              <p className="mt-2">
                Dabei können Daten (z. B. IP-Adresse, Geräte-/Browser-Informationen, deine
                Aktionen im Funnel) an Meta übermittelt und ggf. in die USA übertragen werden.
                Du kannst deine Einwilligung jederzeit mit Wirkung für die Zukunft widerrufen
                (über „Cookie-Einstellungen“ im Seitenfuß oder durch Löschen der Cookies).
              </p>
            </section>

            <section>
              <h2 className="text-lg font-semibold text-ink">6. Deine Rechte</h2>
              <p className="mt-2">
                Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung,
                Datenübertragbarkeit und Widerspruch sowie das Recht, dich bei einer
                Aufsichtsbehörde zu beschweren.
              </p>
            </section>
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
