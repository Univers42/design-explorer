import { FadeUp } from "./FadeUp"
import { steps } from "@/data"

export function HowItWorks() {
  return (
    <section id="how" className="relative overflow-hidden bg-ink-2 py-24 sm:py-32">
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-full -translate-x-1/2 bg-gradient-to-r from-transparent via-chan-g/60 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-6">
        <FadeUp className="max-w-2xl">
          <span className="font-mono text-[11px] uppercase tracking-[0.35em] text-chan-r">
            // workflow
          </span>
          <h2 className="mt-4 font-display text-4xl leading-tight text-white sm:text-6xl">
            Three twists to <span className="rgb-split">live</span>
          </h2>
        </FadeUp>

        <ol className="mt-16 grid gap-8 md:grid-cols-3">
          {steps.map((s, i) => (
            <FadeUp key={s.n} delay={i * 0.1}>
              <li className="rgb-frame group h-full rounded-2xl p-8">
                <span
                  className="glitch font-display text-6xl text-white"
                  data-text={s.n}
                >
                  {s.n}
                </span>
                <h3 className="mt-5 text-xl font-semibold text-white">
                  {s.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/55">
                  {s.body}
                </p>
              </li>
            </FadeUp>
          ))}
        </ol>
      </div>
    </section>
  )
}
