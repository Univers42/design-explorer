import { logos } from "@/data"

export function LogoStrip() {
  const row = [...logos, ...logos]
  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-ink-2 py-8">
      <p className="mb-6 text-center font-mono text-[11px] uppercase tracking-[0.35em] text-white/40">
        Trusted by teams shipping at the edge
      </p>
      <div className="relative">
        <div className="dt-marquee gap-16 px-8">
          {row.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="rgb-split shrink-0 font-display text-2xl tracking-wide text-white/70"
            >
              {name}
            </span>
          ))}
        </div>
        {/* edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-ink-2 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink-2 to-transparent" />
      </div>
    </section>
  )
}
