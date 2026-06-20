import { FadeUp } from "@/components/FadeUp"
import { process } from "@/data"

export function Process() {
  return (
    <section id="process" className="scroll-mt-24 px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <FadeUp className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gradient-brand">
            How we work
          </p>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            A calm, predictable process
          </h2>
          <p className="mt-4 text-lg text-white/65">
            No black boxes. You see progress every week and always know what
            happens next.
          </p>
        </FadeUp>

        <div className="relative mt-14 grid gap-5 md:grid-cols-4">
          {process.map((p, i) => (
            <FadeUp key={p.step} delay={i * 0.08}>
              <div className="relative h-full rounded-2xl glass p-6">
                <span className="text-5xl font-bold text-gradient-brand">
                  {p.step}
                </span>
                <h3 className="mt-4 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-white/60">
                  {p.desc}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
