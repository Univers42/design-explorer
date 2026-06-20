const ITEMS = [
  "Solar Arrays",
  "EV Charging",
  "Home Storage",
  "Small Wind",
  "Grid Sell-back",
  "Lifetime Servicing",
  "Carbon Reporting",
]

export function Marquee() {
  const row = [...ITEMS, ...ITEMS]
  return (
    <section
      aria-hidden="true"
      className="border-y border-border bg-olive py-4 text-primary-foreground"
    >
      <div className="flex overflow-hidden">
        <div className="animate-scroll flex shrink-0 items-center gap-10 whitespace-nowrap pr-10">
          {row.map((item, i) => (
            <span key={i} className="flex items-center gap-10">
              <span className="font-serif text-lg italic md:text-xl">
                {item}
              </span>
              <span className="text-gold">&#10047;</span>
            </span>
          ))}
        </div>
        <div className="animate-scroll flex shrink-0 items-center gap-10 whitespace-nowrap pr-10">
          {row.map((item, i) => (
            <span key={i} className="flex items-center gap-10">
              <span className="font-serif text-lg italic md:text-xl">
                {item}
              </span>
              <span className="text-gold">&#10047;</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
