import { FadeDown } from "@/components/FadeDown"
import { steps } from "@/data"

export function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-24 bg-secondary/40 px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <FadeDown>
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-primary">
            How it works
          </p>
        </FadeDown>
        <FadeDown delay={0.1}>
          <h2 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight-custom md:text-5xl">
            From sunlight to savings in three steps
          </h2>
        </FadeDown>

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {steps.map((s, i) => (
            <FadeDown key={s.n} delay={i * 0.1}>
              <div className="relative">
                <span className="text-6xl font-bold tracking-tight-custom text-primary/25">
                  {s.n}
                </span>
                <h3 className="mt-3 text-2xl font-semibold">{s.title}</h3>
                <p className="mt-3 max-w-sm text-muted-foreground">{s.desc}</p>
              </div>
            </FadeDown>
          ))}
        </div>
      </div>
    </section>
  )
}
