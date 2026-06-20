import { FadeUp } from "@/components/FadeUp"
import { steps } from "@/data"

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-24 px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-primary">
            Solutions
          </p>
          <h2 className="text-display mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            From open req to signed offer
          </h2>
          <p className="mt-4 text-muted-foreground">
            Grow plugs into the way you already hire and quietly removes the
            busywork between every stage.
          </p>
        </FadeUp>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <FadeUp key={s.no} delay={i * 0.1} className="h-full">
              <div className="relative h-full rounded-2xl glass p-8">
                <span className="text-display hero-gradient-text text-5xl font-semibold">
                  {s.no}
                </span>
                <h3 className="mt-5 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {s.blurb}
                </p>
                {i < steps.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute right-6 top-9 hidden text-primary/50 md:block"
                  >
                    →
                  </span>
                )}
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
