import { Check, Mic } from "lucide-react"
import { plans } from "@/data"
import { Reveal } from "@/components/Reveal"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function Pricing() {
  return (
    <section id="pricing" className="px-4 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-sm uppercase tracking-widest text-voice">
            Pricing
          </p>
          <h2 className="font-display mt-3 text-4xl font-bold tracking-tightest md:text-5xl">
            Start talking for free
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Every plan is fully voice-first and fully accessible. Upgrade when
            your story needs the whole studio.
          </p>
        </Reveal>

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08} className="h-full">
              <article
                className={cn(
                  "relative flex h-full flex-col rounded-[2rem] p-7",
                  p.featured
                    ? "bg-primary text-primary-foreground shadow-[0_30px_70px_-30px_rgba(107,143,175,0.7)]"
                    : "ambient-card"
                )}
              >
                {p.featured && (
                  <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-speaking px-3 py-1 text-xs font-semibold text-white">
                    <Mic className="size-3" /> Most chosen
                  </span>
                )}
                <h3 className="font-display text-2xl font-semibold tracking-tight">
                  {p.name}
                </h3>
                <p
                  className={cn(
                    "mt-1.5 text-sm",
                    p.featured ? "text-primary-foreground/80" : "text-muted-foreground"
                  )}
                >
                  {p.blurb}
                </p>
                <div className="mt-5 flex items-baseline gap-1.5">
                  <span className="font-display text-4xl font-bold tracking-tightest">
                    {p.price}
                  </span>
                  <span
                    className={cn(
                      "text-sm",
                      p.featured ? "text-primary-foreground/70" : "text-muted-foreground"
                    )}
                  >
                    {p.cadence}
                  </span>
                </div>

                <ul className="mt-6 flex flex-1 flex-col gap-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-[15px]">
                      <span
                        className={cn(
                          "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full",
                          p.featured
                            ? "bg-white/20 text-white"
                            : "bg-secondary text-primary"
                        )}
                      >
                        <Check className="size-3" />
                      </span>
                      <span
                        className={cn(
                          p.featured ? "text-primary-foreground/90" : "text-foreground"
                        )}
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  asChild
                  size="lg"
                  variant={p.featured ? "secondary" : "default"}
                  className={cn(
                    "mt-7 h-12 cursor-pointer rounded-full text-base",
                    p.featured && "bg-white text-primary hover:bg-white/90"
                  )}
                >
                  <a href="#start">{p.cta}</a>
                </Button>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
