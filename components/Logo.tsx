import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2 font-semibold tracking-tight ${className}`}
      aria-label="Trace.health Startseite"
    >
      <span className="grid h-7 w-7 place-items-center rounded-full bg-accent text-cream">
        {/* Puls-/Trace-Mark */}
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M2 12h4l2.5-7 4 14L17 9l2 3h3"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="text-lg">
        Trace<span className="text-accent">.health</span>
      </span>
    </Link>
  );
}
