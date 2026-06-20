import { logos } from "@/data"

/** Infinite logo marquee — duplicated track translated -50% (matches spec keyframe). */
export function LogoStrip() {
  const track = [...logos, ...logos]
  return (
    <section
      aria-label="Trusted by talent teams"
      className="relative border-y border-white/5 bg-background py-10"
    >
      <p className="mb-7 text-center text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
        Trusted by talent teams at fast-growing companies
      </p>
      <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <div className="flex w-max animate-marquee items-center gap-16 group-hover:[animation-play-state:paused]">
          {track.map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="select-none whitespace-nowrap text-2xl font-semibold tracking-tight text-foreground/45 transition-colors hover:text-foreground/80"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
