import { prisma } from "./prisma";

export type FunnelStep = { type: string; label: string; sessions: number };
export type SourceRow = { source: string; sessions: number; conversions: number };
export type PharmacyRow = { pharmacy: string; conversions: number };
export type LeadRow = {
  email: string;
  pharmacyName: string | null;
  testKey: string | null;
  slot: string | null;
  createdAt: Date;
};

const FUNNEL_LABELS: Record<string, string> = {
  PAGE_VIEW: "Seitenaufruf",
  PHARMACY_SELECTED: "Apotheke gewählt",
  TEST_SELECTED: "Test gewählt",
  CHECKOUT_VIEWED: "Checkout gesehen",
  PAYMENT_CLICKED: "„Bezahlen“ geklickt (Conversion)",
  EMAIL_SUBMITTED: "E-Mail hinterlassen (Lead)",
};
const FUNNEL_ORDER = Object.keys(FUNNEL_LABELS);

export type Stats = {
  totalSessions: number;
  totalConversions: number;
  totalLeads: number;
  conversionRate: number;
  funnel: FunnelStep[];
  bySource: SourceRow[];
  byPharmacy: PharmacyRow[];
  leads: LeadRow[];
};

export async function getStats(): Promise<Stats> {
  const totalSessions = await prisma.session.count();
  const totalLeads = await prisma.lead.count();

  const perType = await prisma.$queryRaw<{ type: string; sessions: number }[]>`
    SELECT type::text AS type, COUNT(DISTINCT "sessionId")::int AS sessions
    FROM "Event" GROUP BY type
  `;
  const typeMap = new Map(perType.map((r) => [r.type, r.sessions]));

  const funnel: FunnelStep[] = FUNNEL_ORDER.map((type) => ({
    type,
    label: FUNNEL_LABELS[type],
    sessions: typeMap.get(type) ?? 0,
  }));

  const totalConversions = typeMap.get("PAYMENT_CLICKED") ?? 0;
  const conversionRate = totalSessions > 0 ? totalConversions / totalSessions : 0;

  const bySource = await prisma.$queryRaw<SourceRow[]>`
    SELECT COALESCE(s."utmSource", '(direkt)') AS source,
           COUNT(DISTINCT s.id)::int AS sessions,
           COUNT(DISTINCT e."sessionId") FILTER (WHERE e.type = 'PAYMENT_CLICKED')::int AS conversions
    FROM "Session" s
    LEFT JOIN "Event" e ON e."sessionId" = s.id
    GROUP BY 1
    ORDER BY sessions DESC
  `;

  const byPharmacy = await prisma.$queryRaw<PharmacyRow[]>`
    SELECT COALESCE(metadata->>'pharmacyName', '(unbekannt)') AS pharmacy,
           COUNT(*)::int AS conversions
    FROM "Event"
    WHERE type = 'PAYMENT_CLICKED'
    GROUP BY 1
    ORDER BY conversions DESC
    LIMIT 20
  `;

  const leads = await prisma.lead.findMany({
    orderBy: { createdAt: "desc" },
    take: 50,
    select: { email: true, pharmacyName: true, testKey: true, slot: true, createdAt: true },
  });

  return {
    totalSessions,
    totalConversions,
    totalLeads,
    conversionRate,
    funnel,
    bySource,
    byPharmacy,
    leads,
  };
}
