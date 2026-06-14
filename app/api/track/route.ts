import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { Prisma, type EventType } from "@/app/generated/prisma/client";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const COOKIE = "tid";
const MAX_AGE = 60 * 60 * 24 * 180; // 180 Tage

const ALLOWED: ReadonlySet<EventType> = new Set<EventType>([
  "PAGE_VIEW",
  "PHARMACY_SELECTED",
  "TEST_SELECTED",
  "CHECKOUT_VIEWED",
  "PAYMENT_CLICKED",
  "EMAIL_SUBMITTED",
]);

type Body = {
  type?: string;
  metadata?: Record<string, unknown>;
  utm?: Record<string, string>;
  path?: string;
  referrer?: string;
};

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => null)) as Body | null;
  const type = body?.type as EventType | undefined;
  if (!type || !ALLOWED.has(type)) {
    return NextResponse.json({ ok: false, error: "invalid type" }, { status: 400 });
  }

  const utm = body?.utm ?? {};
  let sessionId = req.cookies.get(COOKIE)?.value;

  // Session sicherstellen (erstellen, wenn kein/ungültiges Cookie).
  let exists = false;
  if (sessionId) {
    exists = (await prisma.session.count({ where: { id: sessionId } })) > 0;
  }
  if (!exists) {
    const created = await prisma.session.create({
      data: {
        utmSource: utm.utm_source ?? null,
        utmMedium: utm.utm_medium ?? null,
        utmCampaign: utm.utm_campaign ?? null,
        utmContent: utm.utm_content ?? null,
        utmTerm: utm.utm_term ?? null,
        referrer: body?.referrer ?? null,
        userAgent: req.headers.get("user-agent") ?? null,
        landingPath: body?.path ?? null,
      },
    });
    sessionId = created.id;
  }

  await prisma.event.create({
    data: {
      sessionId: sessionId!,
      type,
      metadata: (body?.metadata ?? {}) as Prisma.InputJsonValue,
    },
  });

  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, sessionId!, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: MAX_AGE,
    path: "/",
  });
  return res;
}
