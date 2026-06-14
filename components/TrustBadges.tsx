const ITEMS = [
  { label: "Zertifiziertes Fachlabor" },
  { label: "Ergebnisse in 24h" },
  { label: "90+ Biomarker" },
  { label: "Blutabnahme in deiner Apotheke" },
];

export function TrustBadges() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
      {ITEMS.map((item) => (
        <span
          key={item.label}
          className="inline-flex items-center gap-2 text-sm text-muted"
        >
          <Check />
          {item.label}
        </span>
      ))}
    </div>
  );
}

function Check() {
  return (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden>
      <circle cx="10" cy="10" r="10" fill="var(--color-mint)" />
      <path
        d="M6 10.5l2.5 2.5L14 7.5"
        stroke="var(--color-accent-dark)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
