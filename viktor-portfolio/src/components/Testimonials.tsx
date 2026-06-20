import { Star, Quote } from "lucide-react"
import { Reveal } from "@/components/Reveal"
import { TESTIMONIALS } from "@/data"

export function Testimonials() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow text-accent">Real results</span>
          <h2 className="display mt-3 text-3xl font-extrabold sm:text-4xl">
            Teams that shipped — and saw the lift
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <figure className="card-surface flex h-full flex-col p-6">
                <Quote className="size-7 text-accent/30" />
                <div className="mt-2 flex items-center gap-1 text-[var(--color-urgency)]">
                  {[...Array(5)].map((_, k) => (
                    <Star key={k} className="size-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-foreground">
                  "{t.quote}"
                </blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                  <span className="grid size-10 place-items-center rounded-full bg-primary font-mono text-xs font-semibold text-primary-foreground">
                    {t.initials}
                  </span>
                  <div>
                    <div className="text-sm font-semibold">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.role}</div>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
