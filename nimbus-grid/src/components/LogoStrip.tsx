const logos = [
  "NORTHWIND",
  "ATLAS DATA",
  "VERTEX OS",
  "HELIO LABS",
  "QUANTA",
  "MERIDIAN",
  "OBELISK",
  "CORVUS",
]

export function LogoStrip() {
  const row = [...logos, ...logos]
  return (
    <section aria-label="Trusted by" className="relative overflow-hidden py-10">
      <div className="mx-auto max-w-[1180px] px-4">
        <p className="eyebrow mb-6 text-center">Trusted by infrastructure teams</p>
      </div>
      <div className="relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
        <div className="marquee-track flex shrink-0 items-center gap-12 pr-12">
          {row.map((name, i) => (
            <span
              key={i}
              className="mono whitespace-nowrap text-sm tracking-[0.18em] text-muted/70"
            >
              {name}
            </span>
          ))}
        </div>
        <div className="marquee-track flex shrink-0 items-center gap-12 pr-12" aria-hidden>
          {row.map((name, i) => (
            <span
              key={i}
              className="mono whitespace-nowrap text-sm tracking-[0.18em] text-muted/70"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
