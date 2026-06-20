import { MARQUEE } from "@/data"

export default function ReelStrip() {
  const row = [...MARQUEE, ...MARQUEE]
  return (
    <section
      id="reel"
      className="scanline relative overflow-hidden border-y border-border bg-black py-5"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-black to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-black to-transparent" />
      <div className="flex w-max animate-marquee gap-10 whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10">
            <span className="font-mono text-sm uppercase tracking-[0.3em] text-muted-foreground">
              {t}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-gold/70" />
          </span>
        ))}
      </div>
    </section>
  )
}
