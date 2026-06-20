import { features, steps } from "@/data"
import { CurvyArrow, Sparkle, Squiggle } from "@/components/Doodles"
import { cn } from "@/lib/utils"

export function Features() {
  return (
    <section id="features" className="relative px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="font-marker text-2xl text-accent">what's in the pencil case</p>
          <h2 className="font-hand mt-1 text-4xl font-bold text-ink sm:text-5xl">
            Everything you need to draw a feed
          </h2>
        </div>

        <div className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2">
          {features.map((f, i) => (
            <div
              key={f.title}
              className={cn(
                "wobble ink-border-3 ink-shadow relative flex gap-4 bg-card p-6",
                i % 2 === 0 ? "rot-l" : "rot-r"
              )}
            >
              <span
                className="ink-border grid size-14 shrink-0 place-items-center rounded-[18px_12px_18px_12px] text-3xl"
                style={{ background: f.color }}
              >
                {f.emoji}
              </span>
              <div>
                <h3 className="font-hand text-2xl font-bold text-ink">{f.title}</h3>
                <p className="mt-1.5 font-body text-lg leading-snug text-ink-soft">
                  {f.body}
                </p>
              </div>
              <Sparkle className="absolute -right-2 -top-2 size-6 text-primary/50" />
            </div>
          ))}
        </div>

        {/* How it works */}
        <div id="how" className="mt-28 scroll-mt-24">
          <div className="text-center">
            <p className="font-marker text-2xl text-primary">three little steps</p>
            <h2 className="font-hand mt-1 text-4xl font-bold text-ink sm:text-5xl">
              From napkin to feed
            </h2>
          </div>

          <div className="relative mt-14 grid gap-12 md:grid-cols-3">
            <Squiggle className="absolute left-0 top-1/2 hidden w-full -translate-y-1/2 text-kraft/40 md:block" />
            {steps.map((s, i) => (
              <div key={s.n} className="relative text-center">
                <div className="relative mx-auto w-fit">
                  <span className="wobble-3 ink-border-3 ink-shadow grid size-20 place-items-center bg-secondary font-hand text-3xl font-bold text-ink">
                    {s.n}
                  </span>
                  {i < steps.length - 1 && (
                    <CurvyArrow className="absolute -right-20 top-2 hidden size-16 text-accent/70 lg:block" />
                  )}
                </div>
                <h3 className="font-hand mt-5 text-2xl font-bold text-ink">
                  {s.title}
                </h3>
                <p className="mx-auto mt-2 max-w-xs font-body text-lg text-ink-soft">
                  {s.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
