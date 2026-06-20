import { features } from "@/data"
import { Reveal } from "./Reveal"

export function Features() {
  return (
    <section id="features" className="px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="nm-inset-sm inline-block rounded-full px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[0.15em] text-accent">
            Features
          </span>
          <h2 className="mt-5 text-[clamp(2rem,4.5vw,3rem)] font-extrabold text-ink">
            Everything you need, nothing you don't
          </h2>
          <p className="mt-4 text-[17px] font-medium text-ink-soft">
            A complete task manager that stays calm and tactile — every control
            extruded from one soft surface, so work feels lighter.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.06}>
              <article className="nm-raised group h-full rounded-[28px] p-6 transition-transform duration-300 hover:-translate-y-1">
                <span
                  className="nm-disc mb-5 grid size-14 place-items-center rounded-[18px]"
                  style={{ color: f.accent }}
                >
                  <f.icon className="size-6" strokeWidth={2.2} />
                </span>
                <h3 className="text-[18px] font-extrabold text-ink">{f.title}</h3>
                <p className="mt-2.5 text-[15px] font-medium leading-relaxed text-ink-soft">
                  {f.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
