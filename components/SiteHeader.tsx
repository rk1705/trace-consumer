import Link from "next/link";
import { Logo } from "./Logo";
import { ButtonLink } from "./Button";

export function SiteHeader({ showCta = true }: { showCta?: boolean }) {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-cream/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Logo />
        <nav className="flex items-center gap-6">
          <Link
            href="/#so-funktionierts"
            className="hidden text-sm text-muted hover:text-ink sm:block"
          >
            So funktioniert&apos;s
          </Link>
          <Link
            href="/#leistungen"
            className="hidden text-sm text-muted hover:text-ink sm:block"
          >
            Leistungen
          </Link>
          {showCta && (
            <ButtonLink href="/apotheke" size="md">
              Mitglied werden
            </ButtonLink>
          )}
        </nav>
      </div>
    </header>
  );
}
