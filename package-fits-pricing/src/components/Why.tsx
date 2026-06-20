import { whyPoints } from "@/data"
import { Reveal } from "@/components/Reveal"

export function Why() {
  return (
    <section id="why" className="scroll-mt-20 bg-card/50 py-20 md:py-28">
      <div className="shell">
        <div className="max-w-2xl">
          <Reveal>
            <p className="eyebrow text-muted-foreground">Why teams pick Tilt</p>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Design that's measured in{" "}
              <em className="font-display italic text-muted-foreground">conversions</em>,
              not compliments.
            </h2>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyPoints.map((p, i) => {
            const Icon = p.icon
            return (
              <Reveal key={p.title} delay={i * 0.08}>
                <article className="group h-full rounded-3xl border-2 border-foreground/10 bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_18px_44px_-20px_var(--accent-glow)]">
                  <span className="grid size-12 place-items-center rounded-2xl bg-primary text-[var(--accent)] transition-transform duration-300 group-hover:scale-110">
                    <Icon className="size-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-foreground">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
