import type { Metadata } from "next";
import { Logo } from "@/components/Logo";
import { getStats, type Stats } from "@/lib/analytics";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Admin", robots: { index: false } };

export default async function AdminPage() {
  let stats: Stats | null = null;
  let error: string | null = null;
  try {
    stats = await getStats();
  } catch (e) {
    error = e instanceof Error ? e.message : "Unbekannter Fehler";
  }

  return (
    <main className="min-h-full bg-cream">
      <div className="mx-auto max-w-5xl px-5 py-10">
        <div className="flex items-center justify-between">
          <Logo />
          <span className="rounded-full bg-ink px-3 py-1 text-xs font-medium text-cream">
            Admin · Analytics
          </span>
        </div>

        {error && (
          <div className="mt-8 rounded-2xl border border-warn/40 bg-card p-6 text-sm">
            <p className="font-medium text-warn">Keine Verbindung zur Datenbank.</p>
            <p className="mt-1 text-muted">{error}</p>
            <p className="mt-2 text-muted">
              Prüfe <code>DATABASE_URL</code> und ob die Migration gelaufen ist.
            </p>
          </div>
        )}

        {stats && <Dashboard stats={stats} />}
      </div>
    </main>
  );
}

function Dashboard({ stats }: { stats: Stats }) {
  const pct = (n: number) => `${(n * 100).toFixed(1).replace(".", ",")} %`;
  const maxFunnel = Math.max(...stats.funnel.map((f) => f.sessions), 1);

  return (
    <div className="mt-8 flex flex-col gap-8">
      {/* KPI-Karten */}
      <div className="grid gap-4 sm:grid-cols-4">
        <Kpi label="Sessions" value={stats.totalSessions} />
        <Kpi label="Conversions (Bezahl-Klicks)" value={stats.totalConversions} accent />
        <Kpi label="Conversion-Rate" value={pct(stats.conversionRate)} />
        <Kpi label="Leads (E-Mails)" value={stats.totalLeads} />
      </div>

      {/* Funnel */}
      <Card title="Funnel">
        <div className="flex flex-col gap-3">
          {stats.funnel.map((f) => (
            <div key={f.type} className="flex items-center gap-4">
              <span className="w-56 shrink-0 text-sm text-ink-soft">{f.label}</span>
              <div className="h-7 flex-1 overflow-hidden rounded-full bg-cream-200">
                <div
                  className="flex h-full items-center justify-end rounded-full bg-accent px-3 text-xs font-medium text-cream"
                  style={{ width: `${Math.max((f.sessions / maxFunnel) * 100, 6)}%` }}
                >
                  {f.sessions}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* UTM-Quellen */}
      <Card title="Nach Quelle (UTM) — für Lead-Kosten je Kanal">
        <Table
          head={["Quelle", "Sessions", "Conversions", "CVR"]}
          rows={stats.bySource.map((r) => [
            r.source,
            String(r.sessions),
            String(r.conversions),
            r.sessions ? pct(r.conversions / r.sessions) : "—",
          ])}
        />
        <p className="mt-3 text-xs text-muted">
          CPL = Ad-Spend des Kanals ÷ Conversions (bzw. ÷ Leads). Spend extern einsetzen.
        </p>
      </Card>

      {/* Apotheken */}
      <Card title="Conversions nach Apotheke">
        <Table
          head={["Apotheke", "Conversions"]}
          rows={stats.byPharmacy.map((r) => [r.pharmacy, String(r.conversions)])}
        />
      </Card>

      {/* Leads */}
      <Card title={`Leads (${stats.leads.length})`}>
        <Table
          head={["E-Mail", "Apotheke", "Test", "Termin", "Zeitpunkt"]}
          rows={stats.leads.map((l) => [
            l.email,
            l.pharmacyName ?? "—",
            l.testKey ?? "—",
            l.slot ?? "—",
            new Date(l.createdAt).toLocaleString("de-DE"),
          ])}
          empty="Noch keine Leads."
        />
      </Card>
    </div>
  );
}

function Kpi({ label, value, accent }: { label: string; value: number | string; accent?: boolean }) {
  return (
    <div
      className={`rounded-2xl border p-5 ${accent ? "border-accent bg-accent text-cream" : "border-line bg-card"}`}
    >
      <p className={`text-sm ${accent ? "text-cream/80" : "text-muted"}`}>{label}</p>
      <p className="mt-1 text-3xl font-semibold tracking-tight">{value}</p>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-line bg-card p-6">
      <h2 className="mb-4 text-lg font-semibold">{title}</h2>
      {children}
    </section>
  );
}

function Table({
  head,
  rows,
  empty,
}: {
  head: string[];
  rows: string[][];
  empty?: string;
}) {
  if (rows.length === 0) {
    return <p className="text-sm text-muted">{empty ?? "Keine Daten."}</p>;
  }
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-line text-muted">
            {head.map((h) => (
              <th key={h} className="py-2 pr-4 font-medium">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-line/60 last:border-0">
              {row.map((cell, j) => (
                <td key={j} className="py-2 pr-4 tabular-nums">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
