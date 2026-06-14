import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Stepper } from "@/components/Stepper";
import { ProductSelector } from "@/components/ProductSelector";

export const metadata: Metadata = {
  title: "Mitgliedschaft wählen",
  description: "Werde Trace-Mitglied oder buche einen einzelnen Check.",
};

export default function TestPage() {
  return (
    <>
      <SiteHeader showCta={false} />
      <main className="flex-1">
        <div className="mx-auto max-w-5xl px-5 py-10">
          <Stepper current={2} />
          <div className="mt-10 text-center">
            <h1 className="h-display text-3xl font-semibold sm:text-4xl">
              Dein Körper, das ganze Jahr im Blick
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-ink-soft">
              Werde Mitglied und miss den Verlauf — oder buche einen einzelnen Check.
              Ergebnisse in 24h in der App.
            </p>
          </div>
          <div className="mt-12">
            <ProductSelector />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
