import { Check, Star } from "lucide-react"
import { Reveal } from "@/components/Reveal"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { PLANS } from "@/data"

export function Pricing() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="pricing" className="scroll-mt-28 border-y border-border bg-card/50 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow text-accent">Simple, fixed pricing</span>
          <h2 className="display mt-3 text-3xl font-extrabold sm:text-4xl">
            Pick a way to start
          </h2>
          <p className="mt-4 text-muted-foreground">
            Fixed scope, fixed price, no surprises. Start free — upgrade only
            when the numbers make sense.
          </p>
        </Reveal>

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08} className="h-full">
              <div
                className={cn(
                  "card-surface relative flex h-full flex-col p-7 transition-all duration-300",
                  p.highlighted
                    ? "border-accent ring-2 ring-accent/30 shadow-[var(--shadow-lift)] lg:-translate-y-3"
                    : "hover:-translate-y-1"
                )}
              >
                {p.highlighted && "badge" in p && (
                  <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-accent px-3 py-1 font-mono text-[0.65rem] uppercase tracking-widest text-accent-foreground shadow-[var(--shadow-cta)]">
                    <Star className="size-3 fill-current" /> {p.badge}
                  </span>
                )}
                <h3 className="font-display text-lg font-bold">{p.name}</h3>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="display text-4xl font-extrabold">{p.price}</span>
                  {p.cadence && (
                    <span className="text-sm text-muted-foreground">{p.cadence}</span>
                  )}
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{p.blurb}</p>
                <ul className="mt-6 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <Check
                        className={cn(
                          "mt-0.5 size-4 shrink-0",
                          p.highlighted ? "text-accent" : "text-[var(--color-success)]"
                        )}
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  variant={p.highlighted ? "cta" : "outline"}
                  className="mt-7 w-full"
                  onClick={() => go("#book")}
                >
                  {p.cta}
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
