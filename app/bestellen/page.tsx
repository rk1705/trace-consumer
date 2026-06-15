import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Stepper } from "@/components/Stepper";
import { CheckoutClient } from "@/components/CheckoutClient";

export const metadata: Metadata = {
  title: "Vormerken",
  description: "Merke deinen Test unverbindlich vor und sichere dir 10 % Rabatt auf die erste Buchung.",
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
              Fast geschafft — sichere dir 10 % auf die erste Buchung
            </h1>
            <p className="mt-3 max-w-xl text-ink-soft">
              Merke deinen Test unverbindlich vor. Heute zahlst du nichts — du erhältst deinen
              Rabattcode für die erste Buchung per E-Mail.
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
