import { Reveal } from "./Reveal"
import { Eyebrow } from "./Features"
import { steps } from "@/data"

export function HowItWorks() {
  return (
    <section id="showcase" className="scroll-mt-24 px-5 py-20 sm:px-10">
      <div className="mx-auto max-w-[1100px]">
        <Reveal>
          <div className="mb-14 text-center">
            <Eyebrow>Showcase</Eyebrow>
            <h2 className="mt-4 text-[clamp(28px,4vw,42px)] font-medium tracking-[-1px] text-ink">
              From miss to home in three soft steps
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.1}>
              <div className="neu-raised relative h-full rounded-soft p-8">
                <div className="neu-convex mb-6 grid h-16 w-16 place-items-center rounded-2xl">
                  <span className="bg-gradient-to-br from-violet-soft to-violet-deep bg-clip-text text-2xl font-bold text-transparent">
                    {s.n}
                  </span>
                </div>
                <h3 className="mb-2 text-lg font-semibold tracking-tight text-ink">{s.title}</h3>
                <p className="text-sm leading-relaxed text-ink-soft">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
