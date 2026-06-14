import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { TrustBadges } from "@/components/TrustBadges";
import { ButtonLink } from "@/components/Button";
import { BIOMARKER_CATEGORIES, PRODUCTS, formatEuro } from "@/lib/products";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <LogoStrip />
        <HowItWorks />
        <Leistungen />
        <Pricing />
        <WhyApotheke />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-accent-soft px-3 py-1 text-sm font-medium text-accent-dark">
            <span className="h-2 w-2 rounded-full bg-accent" /> Jetzt in Berlin
          </span>
          <h1 className="h-display mt-5 text-4xl font-semibold text-ink sm:text-5xl lg:text-6xl">
            Dein kompletter Gesundheits-Check — in der Apotheke um die Ecke.
          </h1>
          <p className="mt-5 max-w-lg text-lg text-ink-soft">
            90+ Biomarker aus einer Blutabnahme bei dir in der Nähe. Verständliche
            Ergebnisse in der App — in nur 24 Stunden. Kein Arzttermin, keine Wartezeit.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/apotheke" size="lg">
              Apotheke in deiner Nähe finden
            </ButtonLink>
            <ButtonLink href="#so-funktionierts" variant="ghost" size="lg">
              So funktioniert&apos;s
            </ButtonLink>
          </div>
          <p className="mt-4 text-sm text-muted">
            Full-Check Scan ab <span className="font-semibold text-ink">{formatEuro(150)}</span> ·
            Über 35 Apotheken in Berlin
          </p>
        </div>
        <ReportCard />
      </div>
      <div className="border-y border-line bg-cream-200/60 py-5">
        <div className="mx-auto max-w-6xl px-5">
          <TrustBadges />
        </div>
      </div>
    </section>
  );
}

function ReportCard() {
  const markers = [
    { name: "Vitamin D", value: "82 nmol/l", status: "optimal" },
    { name: "Cholesterin (LDL)", value: "2,1 mmol/l", status: "optimal" },
    { name: "Ferritin", value: "38 µg/l", status: "grenzwertig" },
    { name: "HbA1c", value: "5,2 %", status: "optimal" },
    { name: "TSH", value: "1,8 mU/l", status: "optimal" },
  ];
  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-mint/40 blur-2xl" />
      <div className="rounded-[1.75rem] border border-line bg-card p-6 shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-muted">Dein Gesundheits-Report</p>
            <p className="font-semibold">Full-Check Scan</p>
          </div>
          <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent-dark">
            Fertig in 24h
          </span>
        </div>
        <div className="mt-5 flex flex-col gap-2.5">
          {markers.map((m) => (
            <div
              key={m.name}
              className="flex items-center justify-between rounded-xl bg-cream px-3.5 py-2.5"
            >
              <span className="text-sm">{m.name}</span>
              <span className="flex items-center gap-2">
                <span className="text-sm font-medium tabular-nums">{m.value}</span>
                <Dot status={m.status} />
              </span>
            </div>
          ))}
        </div>
        <div className="mt-5 rounded-xl bg-ink px-4 py-3 text-sm text-cream">
          <span className="font-semibold">Empfehlung:</span> Ferritin im Blick behalten —
          Tipps in der App.
        </div>
      </div>
    </div>
  );
}

function Dot({ status }: { status: string }) {
  const color = status === "optimal" ? "bg-accent" : "bg-[var(--color-warn)]";
  return <span className={`h-2.5 w-2.5 rounded-full ${color}`} title={status} />;
}

function LogoStrip() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-10">
      <p className="text-center text-sm text-muted">
        Misst dieselben Werte wie dein Hausarzt — Herz, Stoffwechsel, Schilddrüse,
        Vitamine & mehr.
      </p>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      n: "1",
      title: "Apotheke wählen",
      desc: "Such dir aus über 35 Berliner Apotheken die nächste in deiner Nähe aus.",
    },
    {
      n: "2",
      title: "Blut abnehmen lassen",
      desc: "5 Minuten vor Ort. Geschultes Apothekenpersonal nimmt dir Blut ab.",
    },
    {
      n: "3",
      title: "Ergebnisse in der App",
      desc: "Innerhalb von 24h erhältst du verständliche Ergebnisse & Empfehlungen.",
    },
  ];
  return (
    <section id="so-funktionierts" className="scroll-mt-20 bg-cream-200/60 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead
          eyebrow="So funktioniert's"
          title="In drei Schritten zu deinem Gesundheits-Check"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n} className="rounded-2xl border border-line bg-card p-7">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-accent text-lg font-semibold text-cream">
                {s.n}
              </span>
              <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-ink-soft">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Leistungen() {
  return (
    <section id="leistungen" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead
          eyebrow="Was wird gemessen"
          title="Über 90 Biomarker — der ganzheitliche Blick auf deine Gesundheit"
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BIOMARKER_CATEGORIES.map((c) => (
            <div
              key={c.name}
              className="flex items-start gap-4 rounded-2xl border border-line bg-card p-6"
            >
              <span className="text-2xl">{c.icon}</span>
              <div>
                <h3 className="font-semibold">{c.name}</h3>
                <p className="mt-1 text-sm text-muted">{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section className="bg-cream-200/60 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead
          eyebrow="Pakete"
          title="Transparente Preise, keine Abo-Falle"
          sub="Einmalzahlung pro Check. Termin & Blutabnahme in deiner Apotheke inklusive."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {PRODUCTS.map((p) => (
            <div
              key={p.key}
              className={[
                "relative flex flex-col rounded-2xl border bg-card p-7",
                p.recommended ? "border-accent shadow-lg ring-1 ring-accent" : "border-line",
              ].join(" ")}
            >
              {p.recommended && (
                <span className="absolute -top-3 left-7 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-cream">
                  Beliebt
                </span>
              )}
              <h3 className="text-lg font-semibold">{p.name}</h3>
              <p className="text-sm text-muted">{p.tagline}</p>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-3xl font-semibold tracking-tight">
                  {formatEuro(p.price)}
                </span>
                <span className="text-sm text-muted">/ Check</span>
              </div>
              <ul className="mt-5 flex flex-1 flex-col gap-2.5">
                {p.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm text-ink-soft">
                    <span className="mt-1 text-accent">✓</span>
                    {h}
                  </li>
                ))}
              </ul>
              <ButtonLink
                href="/apotheke"
                variant={p.recommended ? "primary" : "ghost"}
                className="mt-6 w-full"
              >
                Apotheke wählen
              </ButtonLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyApotheke() {
  return (
    <section className="py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 lg:grid-cols-2">
        <div>
          <SectionHead
            align="left"
            eyebrow="Warum Apotheke?"
            title="Gesundheitsvorsorge, die in deinen Alltag passt"
          />
          <ul className="mt-6 flex flex-col gap-4">
            {[
              ["Immer in der Nähe", "Über 35 Standorte in Berlin — keine langen Wege, kein Arzttermin."],
              ["Vertrauenswürdig", "Blutabnahme durch geschultes Apothekenpersonal in zertifizierter Umgebung."],
              ["Schnell & flexibel", "Spontan oder mit Wunschtermin. In 5 Minuten erledigt."],
            ].map(([t, d]) => (
              <li key={t} className="flex items-start gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-mint text-accent-dark">
                  ✓
                </span>
                <span>
                  <span className="font-semibold">{t}.</span>{" "}
                  <span className="text-ink-soft">{d}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-line bg-card p-8 shadow-sm">
          <p className="text-2xl font-semibold tracking-tight">
            &bdquo;Endlich Blutwerte verstehen — ohne wochenlang auf einen Termin zu
            warten.&ldquo;
          </p>
          <p className="mt-4 text-sm text-muted">
            Genau dafür bauen wir Trace.health. Vorsorge, die so einfach ist wie ein
            Besuch in der Apotheke.
          </p>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const items = [
    [
      "Tut die Blutabnahme weh?",
      "Es ist eine normale venöse Blutabnahme wie beim Arzt — schnell und durch geschultes Personal.",
    ],
    [
      "Wann bekomme ich meine Ergebnisse?",
      "In der Regel innerhalb von 24 Stunden, verständlich aufbereitet in der Trace.health App.",
    ],
    [
      "Brauche ich eine Überweisung?",
      "Nein. Du buchst direkt online, wählst deine Apotheke und gehst vorbei.",
    ],
    [
      "Was kostet der Check?",
      "Der Full-Check Scan mit 90+ Biomarkern kostet 150 € als Einmalzahlung. Kein Abo.",
    ],
  ];
  return (
    <section className="bg-cream-200/60 py-20">
      <div className="mx-auto max-w-3xl px-5">
        <SectionHead eyebrow="FAQ" title="Häufige Fragen" />
        <div className="mt-10 divide-y divide-line rounded-2xl border border-line bg-card">
          {items.map(([q, a]) => (
            <details key={q} className="group p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between font-medium">
                {q}
                <span className="text-muted transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-ink-soft">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-5xl px-5">
        <div className="rounded-[2rem] bg-ink px-8 py-14 text-center text-cream">
          <h2 className="h-display mx-auto max-w-2xl text-3xl font-semibold sm:text-4xl">
            Bereit für Klarheit über deine Gesundheit?
          </h2>
          <p className="mx-auto mt-4 max-w-md text-cream/80">
            Finde jetzt deine Apotheke in Berlin und sichere dir deinen Full-Check Scan.
          </p>
          <ButtonLink href="/apotheke" size="lg" className="mt-8 bg-cream text-ink hover:bg-mint">
            Apotheke finden
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

function SectionHead({
  eyebrow,
  title,
  sub,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  sub?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-xl"}>
      <p className="text-sm font-semibold uppercase tracking-wide text-accent">{eyebrow}</p>
      <h2 className="h-display mt-2 text-3xl font-semibold sm:text-4xl">{title}</h2>
      {sub && <p className="mt-3 text-ink-soft">{sub}</p>}
    </div>
  );
}
