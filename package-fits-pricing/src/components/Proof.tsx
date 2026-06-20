import { Star, Quote } from "lucide-react"
import { testimonials } from "@/data"
import { Reveal } from "@/components/Reveal"
import { cn } from "@/lib/utils"

export function Proof() {
  return (
    <section id="proof" className="scroll-mt-20 py-20 md:py-28">
      <div className="shell">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="eyebrow text-muted-foreground">Proof, not promises</p>
            <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
              The numbers move when the design does.
            </h2>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <figure
                className={cn(
                  "flex h-full flex-col rounded-3xl border-2 p-6",
                  i === 1
                    ? "border-accent bg-primary text-primary-foreground shadow-[0_24px_60px_-26px_var(--accent-glow)]"
                    : "border-foreground/10 bg-card"
                )}
              >
                <Quote
                  className={cn(
                    "size-7",
                    i === 1 ? "text-[var(--accent)]" : "text-accent-foreground/60"
                  )}
                />
                <blockquote
                  className={cn(
                    "mt-4 flex-1 text-[1.05rem] leading-relaxed",
                    i === 1 ? "text-primary-foreground" : "text-foreground/85"
                  )}
                >
                  "{t.quote}"
                </blockquote>
                <div className="mt-6 flex items-center gap-0.5 text-[var(--urgency)]">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="size-4 fill-current" />
                  ))}
                </div>
                <figcaption className="mt-3">
                  <p className={cn("font-semibold", i === 1 ? "text-primary-foreground" : "text-foreground")}>
                    {t.name}
                  </p>
                  <p
                    className={cn(
                      "text-sm",
                      i === 1 ? "text-primary-foreground/70" : "text-muted-foreground"
                    )}
                  >
                    {t.role}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
