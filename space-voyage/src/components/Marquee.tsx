const ITEMS = [
  "Soil-scrubbed air",
  "Hand-laid stone decks",
  "Slow-burn ion drives",
  "Living terracotta cabins",
  "Navigators, not autopilots",
  "Made by hand",
]

export function Marquee() {
  const row = [...ITEMS, ...ITEMS]
  return (
    <div className="border-y border-border bg-clay/95 py-4 text-cream">
      <div className="relative flex overflow-hidden">
        <div className="animate-scroll flex shrink-0 items-center gap-10 whitespace-nowrap pr-10">
          {row.map((t, i) => (
            <span key={i} className="flex items-center gap-10 text-sm font-medium tracking-wide">
              {t}
              <span className="size-1.5 rounded-full bg-cream/60" />
            </span>
          ))}
        </div>
        <div
          className="animate-scroll flex shrink-0 items-center gap-10 whitespace-nowrap pr-10"
          aria-hidden="true"
        >
          {row.map((t, i) => (
            <span key={i} className="flex items-center gap-10 text-sm font-medium tracking-wide">
              {t}
              <span className="size-1.5 rounded-full bg-cream/60" />
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
