import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { LeadForm } from "@/components/LeadForm";

export const metadata: Metadata = {
  title: "Fast geschafft",
  robots: { index: false },
};

export default function FastGeschafftPage() {
  return (
    <>
      <SiteHeader showCta={false} />
      <main className="flex-1">
        <div className="mx-auto max-w-xl px-5 py-16">
          <div className="rounded-2xl border border-line bg-card p-8 shadow-sm">
            <span className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1 text-sm font-medium text-accent-dark">
              🚀 Wir starten in Kürze
            </span>
            <h1 className="h-display mt-5 text-3xl font-semibold">
              Du bist fast dabei!
            </h1>
            <p className="mt-3 text-ink-soft">
              Trace.health geht in deiner Apotheke gerade an den Start. Trag dich ein und
              wir benachrichtigen dich als <span className="font-medium text-ink">Erste:r</span>,
              sobald du deine Mitgliedschaft starten kannst — mit{" "}
              <span className="font-medium text-ink">20 % Early-Access-Rabatt</span>.
            </p>

            <div className="mt-7">
              <LeadForm />
            </div>

            <p className="mt-5 text-center text-xs text-muted">
              Es wurde noch nichts abgebucht. Kein Spam — nur eine Nachricht zum Start.
            </p>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
