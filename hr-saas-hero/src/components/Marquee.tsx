import { LOGOS } from "@/data"

export function Marquee() {
  const row = [...LOGOS, ...LOGOS]
  return (
    <section className="border-y border-line py-8" aria-label="Trusted by">
      <p className="mb-6 text-center label-kicker text-ink-soft/55">
        Trusted by remote teams everywhere
      </p>
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-paper to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-paper to-transparent" />
        <div className="flex w-max animate-marquee items-center gap-16 pr-16">
          {row.map((name, i) => (
            <span
              key={i}
              className="text-xl font-semibold tracking-tight text-ink/35 transition-colors hover:text-ink"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
