import { FadeDown } from "@/components/FadeDown"
import { steps } from "@/data"

export function HowItWorks() {
  return (
    <section
      id="how"
      className="scroll-mt-20 border-y border-border bg-neutral-50/60 px-5 py-24"
    >
      <div className="mx-auto max-w-[1100px]">
        <div className="max-w-2xl">
          <FadeDown>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-400">
              How it works
            </p>
          </FadeDown>
          <FadeDown delay={0.08}>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tighter-custom md:text-5xl">
              Three steps, seconds to send.
            </h2>
          </FadeDown>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <FadeDown key={s.n} delay={i * 0.08}>
              <div className="relative h-full rounded-2xl border border-border bg-white p-7">
                <span className="text-5xl font-extrabold tracking-tighter-custom text-neutral-200">
                  {s.n}
                </span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight">
                  {s.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-neutral-600">
                  {s.body}
                </p>
              </div>
            </FadeDown>
          ))}
        </div>
      </div>
    </section>
  )
}
