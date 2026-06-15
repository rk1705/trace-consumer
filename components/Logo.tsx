import Link from "next/link";
import Image from "next/image";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2 font-semibold tracking-tight ${className}`}
      aria-label="Trace.health Startseite"
    >
      <Image src="/logo.png" alt="" width={28} height={28} className="h-7 w-7" priority />
      <span className="text-lg">
        Trace<span className="text-accent">.health</span>
      </span>
    </Link>
  );
}
