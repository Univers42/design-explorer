import { LOGOS } from "@/data"

export function LogoStrip() {
  const row = [...LOGOS, ...LOGOS]
  return (
    <section className="relative border-y border-white/10 bg-white/[0.015] py-10">
      <p className="mb-7 text-center text-xs uppercase tracking-[0.3em] text-muted-foreground">
        Powering automation at fast-moving teams
      </p>
      <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        <div className="marquee-track flex w-max items-center gap-16 pr-16">
          {row.map((name, i) => (
            <span
              key={i}
              className="font-display text-2xl font-semibold whitespace-nowrap text-muted-foreground/60 transition-colors hover:text-foreground"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
