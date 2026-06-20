const items = [
  "Transparent",
  "Deterministic",
  "Fixed-scope",
  "No discovery calls",
  "Grid-built",
  "11-day average",
  "Zero hidden fees",
  "One number",
]

export function Marquee() {
  const row = [...items, ...items]
  return (
    <div className="overflow-hidden border-b border-line bg-ink py-4 text-paper">
      <div className="flex w-max animate-marquee items-center">
        {row.map((t, i) => (
          <div key={i} className="flex items-center">
            <span className="px-6 text-sm font-medium tracking-tight whitespace-nowrap">
              {t}
            </span>
            <span className="h-1.5 w-1.5 bg-accent" />
          </div>
        ))}
      </div>
    </div>
  )
}
