import Link from "next/link";
import { Logo } from "./Logo";
import { CookieSettingsLink } from "./CookieSettings";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-cream-200">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="flex flex-col justify-between gap-8 sm:flex-row">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-3 text-sm text-muted">
              Die tiefste Ebene deiner Gesundheit — Blutabnahme in deiner Apotheke,
              im Verlauf gemessen. Ergebnisse in 24h.
            </p>
          </div>
          <nav className="flex flex-col gap-2 text-sm text-muted">
            <span className="font-semibold text-ink">Rechtliches</span>
            <Link href="/impressum" className="hover:text-ink">
              Impressum
            </Link>
            <Link href="/datenschutz" className="hover:text-ink">
              Datenschutz
            </Link>
            <CookieSettingsLink />
          </nav>
        </div>
        <p className="mt-10 text-xs text-muted">
          © {new Date().getFullYear()} Trace.health. Aktuell im Aufbau in Berlin.
          Trace.health ist kein Ersatz für ärztliche Diagnostik.
        </p>
      </div>
    </footer>
  );
}
