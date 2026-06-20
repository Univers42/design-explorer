const ITEMS = [
  "Adaptive control core",
  "Safety-rated by design",
  "Live OEE telemetry",
  "Teach by demonstration",
  "Fleet orchestration",
  "Predictive service",
  "Recipe versioning",
]

export default function Marquee() {
  const row = [...ITEMS, ...ITEMS]
  return (
    <div className="overflow-hidden border-y border-[var(--color-outline-variant)] bg-[var(--color-surface-container-low)] py-4">
      <div className="md3-marquee flex w-max items-center gap-3 whitespace-nowrap">
        {row.map((t, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-3 rounded-full bg-[var(--color-surface-container-lowest)] px-5 py-2 text-sm font-medium text-[var(--color-on-surface-variant)] md3-elev-1"
          >
            <span className="size-1.5 rounded-full bg-[var(--color-primary)]" />
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}
