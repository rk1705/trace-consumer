import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Stepper } from "@/components/Stepper";
import { CheckoutClient } from "@/components/CheckoutClient";

export const metadata: Metadata = {
  title: "Bestellen",
  description: "Termin wählen und deinen Gesundheits-Check verbindlich buchen.",
};

export default function BestellenPage() {
  return (
    <>
      <SiteHeader showCta={false} />
      <main className="flex-1">
        <div className="mx-auto max-w-5xl px-5 py-10">
          <Stepper current={3} />
          <div className="mt-10">
            <h1 className="h-display text-3xl font-semibold sm:text-4xl">
              Fast geschafft — bestätige deine Bestellung
            </h1>
            <p className="mt-3 max-w-xl text-ink-soft">
              Wähle optional einen Wunschtermin und schließe deine Buchung ab.
            </p>
          </div>
          <div className="mt-10">
            <CheckoutClient />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
