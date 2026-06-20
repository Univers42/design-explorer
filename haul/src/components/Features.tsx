import { FEATURES } from "@/data"
import { Reveal } from "./Reveal"
import { cn } from "@/lib/utils"

const TINT: Record<string, string> = {
  acid: "bg-acid",
  red: "bg-red text-white",
  blue: "bg-blue text-white",
  pink: "bg-pink",
}

export function Features() {
  return (
    <section id="network" className="border-b-[5px] border-ink">
      <div className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:py-24">
        <Reveal>
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="font-display text-5xl leading-[0.9] sm:text-6xl lg:text-7xl">
              BUILT LIKE
              <br />A <span className="bg-acid px-2">LOADING DOCK.</span>
            </h2>
            <p className="max-w-sm border-l-[5px] border-ink pl-4 font-sans text-ink-soft">
              No glossy promises. Six hard guarantees that make HAUL! the
              network shippers actually trust.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.05}>
              <article className="press group h-full cursor-default border-[3px] border-ink bg-white shadow-brutal">
                <div
                  className={cn(
                    "flex items-center justify-between border-b-[3px] border-ink px-4 py-3",
                    TINT[f.color]
                  )}
                >
                  <f.icon className="h-7 w-7" />
                  <span className="font-mono text-xs font-bold uppercase tracking-widest">
                    0{i + 1}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-2xl">{f.title}</h3>
                  <p className="mt-2 font-sans leading-snug text-ink-soft">
                    {f.body}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
