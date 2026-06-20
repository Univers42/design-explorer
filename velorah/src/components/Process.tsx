import { steps } from "@/data"
import { FadeUp } from "./FadeUp"

export function Process() {
  return (
    <section className="relative overflow-hidden py-28">
      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8">
        <FadeUp>
          <p className="mb-3 text-sm tracking-[0.2em] text-aurora-green uppercase">
            How we work
          </p>
          <h2 className="max-w-3xl text-balance text-4xl leading-[1.05] sm:text-6xl">
            From silence to{" "}
            <span className="aurora-text">something that rises.</span>
          </h2>
        </FadeUp>

        <div className="relative mt-16">
          {/* aurora spine */}
          <div className="aurora-ribbon absolute left-0 top-0 hidden h-1 w-full rounded-full opacity-70 lg:block" />
          <div className="grid gap-8 lg:grid-cols-4">
            {steps.map((s, i) => (
              <FadeUp key={s.n} delay={i * 0.08}>
                <div className="lg:pt-10">
                  <div className="aurora-text font-display text-6xl">{s.n}</div>
                  <h3 className="mt-2 text-2xl">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {s.body}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
