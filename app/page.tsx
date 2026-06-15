import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { TrustBadges } from "@/components/TrustBadges";
import { ButtonLink } from "@/components/Button";
import {
  BIOMARKER_CATEGORIES,
  MEMBERSHIP,
  ONE_OFFS,
  formatEuro,
  memberPrice,
} from "@/lib/products";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <LogoStrip />
        <DepthSection />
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
            <span className="h-2 w-2 rounded-full bg-accent" /> Mitgliedschaft · jetzt in Berlin
          </span>
          <h1 className="h-display mt-5 text-4xl font-semibold text-ink sm:text-5xl lg:text-6xl">
            Die tiefste Ebene deiner Gesundheit.
          </h1>
          <p className="mt-5 max-w-lg text-lg text-ink-soft">
            Schlaf, Schritte, Puls misst dein Wearable. <span className="font-semibold text-ink">Trace misst, was darunter liegt — dein Blut.</span>{" "}
            Großer Start-Scan, Re-Check nach 6 Monaten, in der Apotheke um die Ecke.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/apotheke" size="lg">
              Mitglied werden — nur {formatEuro(MEMBERSHIP.perDay ?? 1)}/Tag
            </ButtonLink>
            <ButtonLink href="#so-funktionierts" variant="ghost" size="lg">
              So funktioniert&apos;s
            </ButtonLink>
          </div>
          <p className="mt-4 text-sm text-muted">
            {formatEuro(MEMBERSHIP.price)} / Jahr · jederzeit kündbar · über 35 Apotheken in Berlin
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
            <p className="text-xs text-muted">Deine Werte · Verlauf</p>
            <p className="font-semibold">Trace Mitgliedschaft</p>
          </div>
          <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-medium text-accent-dark">
            Re-Check in 6 Mon.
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
          <span className="font-semibold">Trend:</span> Ferritin seit Start +12 % — dein Plan wirkt.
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
        Hormone, Vitamine & mehr.
      </p>
    </section>
  );
}

function DepthSection() {
  return (
    <section className="bg-ink py-20 text-cream">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-mint">Warum Trace</p>
          <h2 className="h-display mt-2 text-3xl font-semibold sm:text-4xl">
            Ein Blutwert ist ein Foto. Trace ist der Film.
          </h2>
          <p className="mt-4 text-cream/75">
            Ein einzelner Test zeigt einen Moment. Erst der Verlauf zeigt, ob dein
            Körper besser oder schlechter wird — und ob das, was du tust, wirkt.
          </p>
        </div>
        <div className="mx-auto mt-12 grid max-w-3xl gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-cream/15 bg-cream/5 p-6">
            <p className="text-sm font-semibold text-cream/60">Dein Wearable misst die Oberfläche</p>
            <ul className="mt-3 flex flex-col gap-2 text-cream/85">
              {["Puls & Herzfrequenz", "Schritte & Aktivität", "Schlafphasen"].map((x) => (
                <li key={x} className="flex items-center gap-2 text-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-cream/40" /> {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-mint/30 bg-mint/10 p-6">
            <p className="text-sm font-semibold text-mint">Trace misst die Tiefe</p>
            <ul className="mt-3 flex flex-col gap-2 text-cream">
              {["120+ Biomarker im Blut", "Hormone, Stoffwechsel, Entzündung", "Vitamine & Mineralien"].map((x) => (
                <li key={x} className="flex items-center gap-2 text-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-mint" /> {x}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      n: "1",
      title: "Mitglied werden & Apotheke wählen",
      desc: "Such dir aus über 35 Berliner Apotheken die nächste in deiner Nähe.",
    },
    {
      n: "2",
      title: "Start-Scan: Blut abnehmen",
      desc: "5 Minuten vor Ort. Geschultes Apothekenpersonal nimmt dir Blut ab.",
    },
    {
      n: "3",
      title: "App, Verlauf & Re-Check",
      desc: "Ergebnisse in 24h. Nach 6 Monaten misst dein Re-Check den Fortschritt.",
    },
  ];
  return (
    <section id="so-funktionierts" className="scroll-mt-20 bg-cream-200/60 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead
          eyebrow="So funktioniert's"
          title="In drei Schritten zu deinem Gesundheits-Verlauf"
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
          eyebrow="Was wir messen"
          title="Über 120 Biomarker — der ganzheitliche Blick auf deinen Körper"
          sub="Ein Auszug aus den getesteten Werten, gegliedert nach Körpersystem."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BIOMARKER_CATEGORIES.map((c) => (
            <div
              key={c.name}
              className="flex flex-col rounded-2xl border border-line bg-card p-6"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{c.icon}</span>
                <h3 className="font-semibold">{c.name}</h3>
              </div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {c.markers.map((m) => (
                  <li
                    key={m}
                    className="rounded-full bg-cream-200 px-3 py-1 text-xs font-medium text-ink-soft"
                  >
                    {m}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-muted">
          … und viele weitere. Das vollständige Panel siehst du nach deiner Anmeldung in der App.
        </p>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section className="bg-cream-200/60 py-20">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHead
          eyebrow="Mitgliedschaft"
          title="Ein Preis. Dein Körper, das ganze Jahr im Blick."
          sub="Großer Start-Scan, Re-Check nach 6 Monaten, −20 % auf jeden weiteren Test. Jederzeit kündbar."
        />

        {/* Held: Mitgliedschaft */}
        <div className="mx-auto mt-12 max-w-4xl">
          <div className="relative overflow-hidden rounded-[1.75rem] border border-accent bg-card p-8 shadow-lg ring-1 ring-accent">
            <div className="absolute -right-16 -top-16 -z-0 h-56 w-56 rounded-full bg-mint/40 blur-2xl" />
            <div className="relative grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
              <div>
                <span className="rounded-full bg-accent px-3 py-1 text-xs font-semibold text-cream">
                  {MEMBERSHIP.badge ?? "Empfohlen"}
                </span>
                <h3 className="h-display mt-4 text-2xl font-semibold sm:text-3xl">
                  {MEMBERSHIP.name}
                </h3>
                <p className="mt-1 text-ink-soft">{MEMBERSHIP.tagline}</p>
                <ul className="mt-5 flex flex-col gap-2.5">
                  {MEMBERSHIP.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-ink-soft">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-dark">
                        ✓
                      </span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-cream-200/70 p-6">
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-semibold tracking-tight">
                    {formatEuro(MEMBERSHIP.price)}
                  </span>
                  <span className="text-sm text-muted">{MEMBERSHIP.unit}</span>
                </div>
                <p className="mt-1 text-sm font-medium text-accent-dark">
                  das sind nur {formatEuro(MEMBERSHIP.perDay ?? 1)} pro Tag
                </p>
                <p className="mt-3 text-xs text-muted">{MEMBERSHIP.anchor}</p>
                <ButtonLink href="/apotheke" size="lg" className="mt-5 w-full">
                  Mitglied werden
                </ButtonLink>
                <p className="mt-2 text-center text-xs text-muted">
                  Jederzeit kündbar · keine Vorkasse heute
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Downsell: Einzel-Checks */}
        <div className="mx-auto mt-8 max-w-4xl">
          <div className="flex items-baseline justify-between">
            <p className="text-sm font-semibold uppercase tracking-wide text-muted">
              Lieber erst einmal reinschnuppern?
            </p>
            <span className="text-xs text-muted">Als Mitglied −20 %</span>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {ONE_OFFS.map((p) => (
              <div key={p.key} className="flex flex-col rounded-2xl border border-line bg-card p-5">
                <h4 className="font-semibold">{p.name}</h4>
                <p className="text-xs text-muted">{p.biomarkers}+ Biomarker</p>
                <div className="mt-3 flex items-baseline gap-1.5">
                  <span className="text-2xl font-semibold tracking-tight">{formatEuro(p.price)}</span>
                  <span className="text-xs text-muted">einmalig</span>
                </div>
                <p className="mt-1 text-xs text-accent-dark">
                  als Mitglied {formatEuro(memberPrice(p.price))}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-center text-sm text-muted">
            Einzeln getestet zahlst du schnell mehr als die Mitgliedschaft —
            <span className="font-medium text-ink"> zwei Checks kosten bereits 498 €.</span>
          </p>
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
            &bdquo;Endlich sehe ich, ob sich meine Werte verbessern — nicht nur einen
            Zufalls-Wert beim Arzt.&ldquo;
          </p>
          <p className="mt-4 text-sm text-muted">
            Genau dafür bauen wir Trace.health. Vorsorge, die so einfach ist wie ein
            Besuch in der Apotheke — und so tief wie ein Labor.
          </p>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const items = [
    [
      "Was ist in der Mitgliedschaft?",
      "Ein großer Start-Scan mit 120+ Biomarkern, ein Re-Check nach 6 Monaten und −20 % auf jeden weiteren Test im Jahr. Alle Werte in der App, ärztlich eingeordnet.",
    ],
    [
      "Kann ich jederzeit kündigen?",
      "Ja. Die Mitgliedschaft ist jederzeit zum Ende des Jahres kündbar — kein Kleingedrucktes, keine versteckte Verlängerung.",
    ],
    [
      "Geht es auch ohne Mitgliedschaft?",
      "Ja. Du kannst jeden Check auch einmalig buchen. Als Mitglied bekommst du ihn 20 % günstiger — und den Verlauf gratis dazu.",
    ],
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
      "Nein. Du wirst Mitglied, wählst deine Apotheke und gehst vorbei.",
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
            Hör auf zu raten. Fang an zu messen.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-cream/80">
            {formatEuro(MEMBERSHIP.price)} im Jahr — nur {formatEuro(MEMBERSHIP.perDay ?? 1)} am Tag.
            Die tiefste Ebene deiner Gesundheit, das ganze Jahr im Blick.
          </p>
          <ButtonLink href="/apotheke" size="lg" className="mt-8 bg-cream text-ink hover:bg-mint">
            Mitglied werden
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
