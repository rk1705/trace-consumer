import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@/app/generated/prisma/client";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const COOKIE = "tid";

const LeadSchema = z.object({
  email: z.string().email(),
  consent: z.literal(true),
  name: z.string().optional(),
  pharmacyId: z.string().optional(),
  pharmacyName: z.string().optional(),
  testKey: z.string().optional(),
  slot: z.string().optional(),
});

export async function POST(req: NextRequest) {
  const json = await req.json().catch(() => null);
  const parsed = LeadSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Bitte gültige E-Mail angeben und Einwilligung bestätigen." },
      { status: 400 },
    );
  }
  const data = parsed.data;

  let sessionId = req.cookies.get(COOKIE)?.value ?? null;
  if (sessionId) {
    const exists = (await prisma.session.count({ where: { id: sessionId } })) > 0;
    if (!exists) sessionId = null;
  }

  await prisma.lead.create({
    data: {
      sessionId,
      email: data.email.toLowerCase().trim(),
      pharmacyId: data.pharmacyId ?? null,
      pharmacyName: data.pharmacyName ?? null,
      testKey: data.testKey ?? null,
      slot: data.slot ?? null,
      consent: true,
    },
  });

  if (sessionId) {
    await prisma.event.create({
      data: {
        sessionId,
        type: "EMAIL_SUBMITTED",
        metadata: {
          name: data.name ?? null,
          pharmacyId: data.pharmacyId,
          testKey: data.testKey,
          slot: data.slot,
        } as Prisma.InputJsonValue,
      },
    });
  }

  // Optional: Resend-Bestätigungsmail (nur wenn API-Key gesetzt).
  if (process.env.RESEND_API_KEY) {
    await sendConfirmation(data.email).catch(() => {});
  }

  return NextResponse.json({ ok: true });
}

async function sendConfirmation(email: string): Promise<void> {
  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "Trace.health <hallo@trace.health>",
      to: email,
      subject: "Wir melden uns, sobald wir in deiner Apotheke starten",
      text:
        "Danke für dein Interesse an Trace.health!\n\n" +
        "Wir starten gerade in den ersten Berliner Apotheken. " +
        "Sobald deine ausgewählte Apotheke live ist, bist du als Erste:r dabei.\n\n" +
        "Dein Trace.health Team",
    }),
  });
}
