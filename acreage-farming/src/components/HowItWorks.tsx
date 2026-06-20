import { steps } from "@/data"
import { Reveal } from "./Reveal"

export function HowItWorks() {
  return (
    <section id="how" className="relative overflow-hidden px-4 py-20 sm:px-6 lg:py-28">
      {/* earthy band background */}
      <div
        aria-hidden
        className="absolute inset-x-3 inset-y-6 -z-10 rounded-[2.5rem] bg-gradient-to-b from-forest to-leaf"
      />
      <div aria-hidden className="grain absolute inset-x-3 inset-y-6 -z-10 rounded-[2.5rem]" />

      <div className="mx-auto max-w-6xl px-2 py-6 sm:px-8 lg:py-10">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sage">
            How it works
          </p>
          <h2 className="mt-3 font-serif text-4xl text-cream text-balance sm:text-5xl">
            From bare soil to a living plan in a fortnight
          </h2>
          <p className="mt-4 text-lg text-cream/85 text-pretty">
            No trenching, no jargon, no rip-and-replace. Acreage settles into
            your ground the way roots do — gently, then everywhere.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => {
            const Icon = s.icon
            return (
              <Reveal key={s.title} delay={i * 0.1}>
                <div className="relative h-full rounded-[1.75rem] border border-cream/15 bg-cream/8 p-7 backdrop-blur-sm transition-all duration-500 hover:bg-cream/14">
                  <div className="flex items-center gap-3">
                    <span className="grid size-12 place-items-center rounded-[1rem] bg-cream text-forest shadow-[0_8px_20px_-8px_rgba(0,0,0,0.4)]">
                      <Icon className="size-6" />
                    </span>
                    <span className="font-serif text-4xl font-semibold text-cream/30">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-serif text-xl font-semibold text-cream">
                    {s.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-cream/80">
                    {s.body}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
