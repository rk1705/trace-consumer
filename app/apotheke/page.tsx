import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Stepper } from "@/components/Stepper";
import { PharmacyFinder } from "@/components/PharmacyFinder";

export const metadata: Metadata = {
  title: "Apotheke wählen",
  description: "Wähle eine von über 35 Apotheken in Berlin für deine Blutabnahme.",
};

export default function ApothekePage() {
  return (
    <>
      <SiteHeader showCta={false} />
      <main className="flex-1">
        <div className="mx-auto max-w-6xl px-5 py-10">
          <Stepper current={1} />
          <div className="mt-10 text-center">
            <h1 className="h-display text-3xl font-semibold sm:text-4xl">
              Wähle deine Apotheke in Berlin
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-ink-soft">
              Standort freigeben oder PLZ eingeben — wir zeigen dir die Apotheken in
              deiner Nähe, in denen du deinen Check machen kannst.
            </p>
          </div>
          <div className="mt-10">
            <PharmacyFinder />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
