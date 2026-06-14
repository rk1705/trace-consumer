const STEPS = [
  { n: 1, label: "Apotheke" },
  { n: 2, label: "Test" },
  { n: 3, label: "Bestellen" },
];

export function Stepper({ current }: { current: 1 | 2 | 3 }) {
  return (
    <ol className="mx-auto flex max-w-md items-center justify-center gap-2">
      {STEPS.map((step, i) => {
        const done = step.n < current;
        const active = step.n === current;
        return (
          <li key={step.n} className="flex flex-1 items-center gap-2">
            <div className="flex items-center gap-2">
              <span
                className={[
                  "grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-semibold",
                  done
                    ? "bg-accent text-cream"
                    : active
                      ? "bg-ink text-cream"
                      : "bg-cream-200 text-muted ring-1 ring-line",
                ].join(" ")}
              >
                {done ? "✓" : step.n}
              </span>
              <span
                className={`text-sm ${active || done ? "text-ink font-medium" : "text-muted"}`}
              >
                {step.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <span
                className={`mx-1 hidden h-px flex-1 sm:block ${done ? "bg-accent" : "bg-line"}`}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
