import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ButtonLink } from "@/components/Button";

export const metadata: Metadata = {
  title: "Danke",
  robots: { index: false },
};

export default function DankePage() {
  return (
    <>
      <SiteHeader showCta={false} />
      <main className="flex-1">
        <div className="mx-auto max-w-xl px-5 py-20 text-center">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-mint">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M5 12.5l4 4 10-10"
                stroke="var(--color-accent-dark)"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <h1 className="h-display mt-6 text-3xl font-semibold sm:text-4xl">
            Du bist dabei!
          </h1>
          <p className="mx-auto mt-3 max-w-md text-ink-soft">
            Danke für dein Interesse an Trace.health. Wir melden uns per E-Mail, sobald
            deine Apotheke startklar ist — und sichern dir deinen Early-Access-Rabatt.
          </p>
          <div className="mt-8">
            <ButtonLink href="/" variant="ghost">
              Zurück zur Startseite
            </ButtonLink>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
