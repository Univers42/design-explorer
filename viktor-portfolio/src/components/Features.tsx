import { Reveal } from "@/components/Reveal"
import { FEATURES } from "@/data"

export function Features() {
  return (
    <section id="features" className="scroll-mt-28 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow text-accent">Why VK-01</span>
          <h2 className="display mt-3 text-3xl font-extrabold sm:text-4xl">
            Built to convert, not just to load
          </h2>
          <p className="mt-4 text-muted-foreground">
            Every line of the VK-01 engine exists to turn visitors into revenue.
            Fast, scalable, measurable — out of the box.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.06}>
              <article className="group card-surface h-full p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-lift)] hover:border-primary/40">
                <div className="grid size-12 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                  <f.icon className="size-6" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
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
