import { FEATURES } from "@/data"
import { FadeUp } from "@/components/FadeUp"

export function Features() {
  return (
    <section id="features" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <span className="neu-inset-sm inline-flex rounded-full px-4 py-2 text-[13px] font-semibold text-ink-soft">
            What's inside
          </span>
          <h2 className="mt-5 text-balance text-[34px] font-extrabold tracking-tight text-ink sm:text-[44px]">
            One soft surface. Every tool you reach for.
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-ink-soft">
            Each capability is a raised plate on the same calm clay — depth tells
            you what's interactive, never a hard line.
          </p>
        </FadeUp>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <FadeUp key={f.title} delay={i * 0.06}>
              <article className="neu group h-full rounded-3xl p-7 transition-transform duration-300 hover:-translate-y-1">
                <span className="neu-coin mb-5 flex size-14 items-center justify-center rounded-2xl">
                  <f.icon className="size-6 text-accent" />
                </span>
                <h3 className="text-[19px] font-bold text-ink">{f.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-ink-soft">
                  {f.body}
                </p>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
