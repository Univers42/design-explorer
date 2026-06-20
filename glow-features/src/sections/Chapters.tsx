import { chapters } from "@/data"
import { Reveal } from "@/components/Reveal"
import { GlowCard } from "@/components/GlowCard"
import { cn } from "@/lib/utils"

export function Chapters() {
  return (
    <section id="chapters" className="relative px-5 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto mb-20 max-w-2xl text-center">
          <p className="font-chapter mb-4 text-[11px] text-primary">
            The Journey
          </p>
          <h2 className="font-story text-balance text-4xl font-light leading-tight tracking-tight text-foreground md:text-5xl">
            Three chapters of a workspace
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-muted-foreground">
            Read it top to bottom. Each chapter reveals itself as you arrive,
            then lights up in its own colour.
          </p>
        </Reveal>

        <div className="relative">
          {/* Narrative timeline spine */}
          <div
            className="timeline-spine pointer-events-none absolute left-1/2 top-0 hidden h-full w-[2px] -translate-x-1/2 lg:block"
            aria-hidden
          />

          <ol className="flex flex-col gap-24 lg:gap-32">
            {chapters.map((c, i) => {
              const flip = i % 2 === 1
              return (
                <li
                  key={c.id}
                  id={c.id}
                  className="relative scroll-mt-28 grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20"
                >
                  {/* Timeline node */}
                  <span
                    className="absolute left-1/2 top-1/2 z-20 hidden h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full ring-4 ring-background lg:block"
                    style={{ background: c.gradient }}
                    aria-hidden
                  />

                  {/* Story prose column */}
                  <Reveal
                    delay={0.05}
                    className={cn(
                      "order-2",
                      flip ? "lg:order-2 lg:pl-10" : "lg:order-1 lg:pr-10"
                    )}
                  >
                    <p className="font-chapter mb-4 text-[11px] text-muted-foreground">
                      {c.kicker}
                    </p>
                    <div className="mb-5 flex items-baseline gap-4">
                      <span className={cn("font-story text-6xl font-light", c.ink)}>
                        {c.index}
                      </span>
                      <h3 className="font-story text-3xl font-medium tracking-tight text-foreground md:text-4xl">
                        {c.title}
                      </h3>
                    </div>
                    <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
                      {c.story}
                    </p>
                    <div className="mt-7 flex flex-wrap gap-3">
                      {c.beats.map((b) => (
                        <div
                          key={b.label}
                          className="rounded-xl border border-border bg-card/60 px-4 py-2"
                        >
                          <div className="font-mono text-lg font-semibold text-foreground">
                            {b.value}
                          </div>
                          <div className="font-chapter text-[9px] text-muted-foreground">
                            {b.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </Reveal>

                  {/* Glow card column */}
                  <div
                    className={cn(
                      "order-1 flex justify-center",
                      flip ? "lg:order-1 lg:justify-end lg:pr-10" : "lg:order-2 lg:justify-start lg:pl-10"
                    )}
                  >
                    <GlowCard
                      title={c.title}
                      description={c.card}
                      icon={c.icon}
                      gradient={c.gradient}
                      index={c.index}
                      delay={0.1}
                    />
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
