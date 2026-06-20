import { tickerLogos } from "@/data"

export function Marquee() {
  const row = [...tickerLogos, ...tickerLogos]
  return (
    <section className="border-y border-border/60 py-6">
      <p className="mb-4 text-center mono-label text-[11px] text-muted-foreground">
        Trusted by 12,400+ hosts & operators
      </p>
      <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="flex w-max animate-marquee items-center gap-10 group-hover:[animation-play-state:paused]">
          {row.map((name, i) => (
            <span
              key={i}
              className="whitespace-nowrap font-sans text-lg font-bold tracking-tight text-muted-foreground/70"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
