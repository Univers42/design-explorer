import { Reveal } from "@/components/Reveal"
import { Button } from "@/components/ui/button"
import { RITUALS } from "@/data"
import { cn } from "@/lib/utils"

export function Rituals() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="rituals" className="relative py-28">
      {/* organic divider blob */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-80 w-[40rem] -translate-x-1/2 animate-morph-slow bg-chloro/10 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-5">
        <Reveal className="flex flex-col items-end justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.28em] text-cell">
              The daily ritual
            </span>
            <h2 className="mt-4 font-display text-[clamp(2rem,4.4vw,3.4rem)] leading-tight text-spore">
              A ritual for every rhythm of light.
            </h2>
          </div>
          <p className="max-w-sm text-mist">
            Three living formulas tuned to dawn, midday and dusk — each one
            morphs to the hour and to your skin.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {RITUALS.map((r, i) => {
            const Icon = r.icon
            return (
              <Reveal
                key={r.name}
                delay={i * 110}
                className={cn(
                  "group relative flex flex-col overflow-hidden rounded-[2.2rem] p-8 transition-all duration-500 hover:-translate-y-2",
                  r.featured
                    ? "glow-biolum bg-gradient-to-b from-bark/80 to-void-2/80"
                    : "glass-cell"
                )}
              >
                {r.featured && (
                  <span className="absolute right-6 top-6 rounded-full bg-biolum/15 px-3 py-1 text-[0.65rem] uppercase tracking-widest text-biolum">
                    Most loved
                  </span>
                )}

                {/* organic specimen badge */}
                <div className="relative grid size-16 place-items-center">
                  <span className="absolute inset-0 animate-morph animate-breathe bg-gradient-to-br from-chloro/30 to-biolum/20" />
                  <Icon className="relative z-10 size-7 text-biolum-2" strokeWidth={1.7} />
                </div>

                <span className="mt-6 text-xs uppercase tracking-[0.24em] text-mist/70">
                  {r.phase}
                </span>
                <h3 className="mt-2 font-display text-2xl text-spore">
                  {r.name}
                </h3>
                <p className="mt-3 grow leading-relaxed text-mist">{r.note}</p>

                <div className="mt-6 flex items-center justify-between">
                  <span className="font-display text-3xl text-spore">
                    {r.price}
                  </span>
                  <Button
                    variant={r.featured ? "default" : "outline"}
                    size="sm"
                    onClick={() => go("#membership")}
                  >
                    Add to ritual
                  </Button>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
