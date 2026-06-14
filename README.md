# Trace.health — Demand-Validierung (Fake-Door MVP)

Smoke-Test-Landingpage, um vor dem Kauf der Aware-Health-Assets zwei Dinge zu validieren:

1. **Demand** — wollen Consumer einen 150 €-Gesundheits-Check mit Blutabnahme in der
   Apotheke buchen?
2. **Lead-Kosten** — über UTM-Attribution lässt sich pro Kanal die CPL berechnen.

Der Nutzer wählt eine von **~35 echten Berliner Apotheken**, einen **Gesundheits-Check
(Full-Check Scan, 150 €)** und klickt auf **„Jetzt kostenpflichtig bestellen"**. Es wird
**kein Geld eingezogen** (Fake-Door) — der Klick ist die zentrale Conversion. Danach wird
die **E-Mail** erfasst. Jeder Funnel-Schritt + UTM wird geloggt; Auswertung unter `/admin`.

## Stack

- **Next.js 16** (App Router, TypeScript, Turbopack) + **Tailwind CSS 4**
- **Prisma 7** + **Neon** (Postgres) über den `@prisma/adapter-pg` Driver-Adapter
- **react-leaflet** + OpenStreetMap/Carto-Tiles (kein API-Key) für die Apothekenkarte
- **zustand** (Funnel-State), **react-hook-form** + **zod** (Lead-Form / API-Validierung)
- Deploy: **Vercel**

## Funnel

`/` → `/apotheke` → `/test` → `/bestellen` → `/fast-geschafft` → `/danke`

Events (`EventType`): `PAGE_VIEW`, `PHARMACY_SELECTED`, `TEST_SELECTED`, `CHECKOUT_VIEWED`,
`PAYMENT_CLICKED` *(Conversion)*, `EMAIL_SUBMITTED` *(Lead)*.

## Projektstruktur

```
app/
  page.tsx               Landing
  apotheke|test|bestellen|fast-geschafft|danke/   Funnel-Schritte
  admin/page.tsx         Analytics-Dashboard (Basic-Auth via proxy.ts)
  impressum|datenschutz/ Rechtliches (Platzhalter)
  api/track/route.ts     Event-Logging (Session-Cookie + UTM)
  api/lead/route.ts      Lead-Speicherung (+ optional Resend-Mail)
  generated/prisma/      generierter Prisma-Client (gitignored)
components/              UI (Map, Finder, ProductSelector, Checkout, LeadForm, …)
lib/
  pharmacies.ts          ~35 echte Berliner Apotheken (Name, Adresse, Koordinaten)
  berlin-plz.ts          PLZ→Centroid-Lookup (kein externer Geocoder)
  geo.ts                 Haversine + Distanz-Sortierung
  products.ts            Test-Pakete (Basis 49 € / Full-Check 150 € / Performance 249 €)
  store.ts               Funnel-State (sessionStorage)
  track.ts               Client-Tracking-Helper
  prisma.ts              Prisma-Client (pg-Adapter)
  analytics.ts           Aggregationen fürs Admin-Dashboard
prisma/schema.prisma     Session / Event / Lead
proxy.ts                 Basic-Auth-Schutz für /admin
```

## Environment (`.env`)

Siehe `.env.example`. Wichtig:

| Variable         | Zweck                                                          |
| ---------------- | -------------------------------------------------------------- |
| `DATABASE_URL`   | Runtime-Connection (Neon **pooled**, `...-pooler...`)          |
| `DIRECT_URL`     | optional, für Migrations (Neon **direct**, ohne `-pooler`)     |
| `ADMIN_PASSWORD` | Passwort für `/admin` (User beliebig, Basic-Auth)              |
| `RESEND_API_KEY` | optional, Lead-Bestätigungsmail; leer = nur DB-Speicherung     |

## Setup mit Neon (Produktion)

1. Neon-Projekt anlegen → **Pooled** Connection-String als `DATABASE_URL`, **Direct**
   (ohne `-pooler`) als `DIRECT_URL` in `.env`.
2. Migration & Client:
   ```bash
   pnpm install
   pnpm db:deploy      # prisma migrate deploy  (erstmalig: pnpm db:migrate)
   ```
3. Lokal starten:
   ```bash
   pnpm dev            # http://localhost:3000
   ```

## Lokal mit Postgres testen (ohne Neon)

Throwaway-Cluster auf Port 5433 (entspricht `DATABASE_URL` in `.env`):

```bash
initdb -D .localdb/pgdata -U trace --auth=trust
pg_ctl -D .localdb/pgdata -o "-p 5433 -k /tmp" -l .localdb/pg.log start
createdb -h localhost -p 5433 -U trace trace_health
pnpm db:migrate
pnpm dev
```

Stoppen: `pg_ctl -D .localdb/pgdata stop`. Daten ansehen: `pnpm db:studio`.

## Deploy auf Vercel

1. Repo zu Vercel hinzufügen (Framework: Next.js — auto-erkannt).
2. **Environment Variables** setzen: `DATABASE_URL`, `DIRECT_URL`, `ADMIN_PASSWORD`,
   optional `RESEND_API_KEY`.
3. `prisma generate` läuft automatisch via `postinstall`. Migration einmalig ausführen
   (lokal gegen Neon oder als einmaliger Build-Step):
   ```bash
   DIRECT_URL=... DATABASE_URL=... pnpm db:deploy
   ```
4. Deploy. Funnel testen, dann mit `?utm_source=meta&utm_campaign=berlin_test` Ads schalten.

## Auswertung (`/admin`)

Geschützt per Basic-Auth (Passwort = `ADMIN_PASSWORD`). Zeigt Sessions, Funnel-Counts,
Conversion-Rate, Conversions je Apotheke und **UTM-Quellen-Breakdown** (Sessions /
Conversions / CVR). **CPL = Ad-Spend des Kanals ÷ Conversions** (Spend extern einsetzen).

## Anpassen

- **Apotheken**: `lib/pharmacies.ts` (echte Liste; Koordinaten für Karte & Distanz).
- **Preise / Pakete**: `lib/products.ts`.
- **Branding**: Farben/Typo in `app/globals.css` (`@theme`). Orientiert an aware.app
  (warmes Off-White, Grün-Akzent, Geist-Grotesk).
- **Fake-Door → echte Zahlung**: später Stripe im `PAYMENT_CLICKED`-Handler
  (`components/CheckoutClient.tsx`) ergänzen.
- **Vor Live-Schaltung**: Impressum & Datenschutz mit echten Angaben füllen.
