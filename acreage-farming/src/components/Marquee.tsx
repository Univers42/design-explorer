import { logos } from "@/data"

export function Marquee() {
  return (
    <section
      aria-label="Farms growing with Acreage"
      className="relative overflow-hidden border-y border-border/70 bg-paper/50 py-7"
    >
      <p className="mb-5 text-center text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
        Trusted by farms tending the land for generations
      </p>
      <div className="relative flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
        {[0, 1].map((dup) => (
          <div
            key={dup}
            aria-hidden={dup === 1}
            className="flex shrink-0 items-center gap-12 pr-12 motion-safe:animate-marquee"
          >
            {logos.map((name, i) => (
              <span
                key={`${dup}-${i}`}
                className="whitespace-nowrap font-serif text-lg font-medium italic text-soil/70"
              >
                {name}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
