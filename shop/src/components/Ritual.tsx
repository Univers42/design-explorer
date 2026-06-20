import { RITUAL_STEPS } from "@/data"
import { Reveal } from "./Reveal"
import { Sprig } from "./Daisy"

export function Ritual() {
  return (
    <section id="ritual" className="relative overflow-hidden bg-forest-deep py-24 text-petal sm:py-32">
      {/* organic top curve */}
      <svg
        className="absolute inset-x-0 top-0 block w-full -translate-y-px text-cream-deep/60"
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0,40 C300,5 600,75 900,45 C1140,20 1320,55 1440,30 L1440,0 L0,0 Z" fill="currentColor" />
      </svg>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-pollen">
            <Sprig className="h-3 w-12 text-pollen" />
            The slow ritual
          </p>
          <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-medium text-petal">
            From seed to scent in four unhurried steps.
          </h2>
        </Reveal>

        {/* winding stem path of steps */}
        <div className="relative mt-16">
          {/* stem line */}
          <div className="absolute left-6 top-0 hidden h-full w-px bg-gradient-to-b from-pollen/60 via-moss/50 to-pollen/30 sm:block" />
          <div className="space-y-6">
            {RITUAL_STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 100}>
                <div className="relative sm:pl-20">
                  <div className="absolute left-0 top-1 hidden h-12 w-12 items-center justify-center rounded-full border border-pollen/50 bg-forest font-display text-pollen sm:flex">
                    {s.n}
                  </div>
                  <div className="rounded-[1.75rem] border border-petal/12 bg-petal/[0.06] p-7 backdrop-blur-sm transition-colors hover:bg-petal/10">
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-2xl text-pollen sm:hidden">
                        {s.n}
                      </span>
                      <h3 className="font-display text-2xl font-semibold text-petal">
                        {s.title}
                      </h3>
                    </div>
                    <p className="mt-2 max-w-2xl text-petal/70">{s.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
