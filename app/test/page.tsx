import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Stepper } from "@/components/Stepper";
import { ProductSelector } from "@/components/ProductSelector";

export const metadata: Metadata = {
  title: "Test wählen",
  description: "Wähle deinen Gesundheits-Check: Basis, Full-Check Scan oder Performance.",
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
              Wähle deinen Gesundheits-Check
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-ink-soft">
              Vom schnellen Überblick bis zur maximalen Tiefe — alle Checks mit
              Ergebnissen in 24h in der App.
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
