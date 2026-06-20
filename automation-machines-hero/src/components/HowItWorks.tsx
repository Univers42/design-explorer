import { STEPS } from "@/data"
import { Reveal } from "@/components/Reveal"

export default function HowItWorks() {
  return (
    <section id="showcase" className="px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="inline-flex rounded-full bg-[var(--color-secondary-container)] px-4 py-1.5 text-sm font-medium text-[var(--color-on-secondary-container)]">
            From crate to cycle
          </span>
          <h2 className="mt-5 max-w-2xl text-3xl font-extrabold tracking-tight text-[var(--color-on-background)] sm:text-4xl lg:text-5xl">
            Four steps to a self-running line.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08}>
              <div className="md3-state relative h-full overflow-hidden rounded-[28px] bg-[var(--color-surface-container)] p-7 transition-shadow hover:md3-elev-2">
                <span className="font-mono text-5xl font-bold text-[var(--color-primary)]/25">
                  {s.n}
                </span>
                <h3 className="mt-3 text-xl font-bold text-[var(--color-on-surface)]">
                  {s.title}
                </h3>
                <p className="mt-2 leading-relaxed text-[var(--color-on-surface-variant)]">
                  {s.body}
                </p>
                <span className="absolute right-5 top-6 size-2.5 rounded-full bg-[var(--color-tertiary)]" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
