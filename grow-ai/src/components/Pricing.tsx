import { useState } from "react"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FadeUp } from "@/components/FadeUp"
import { tiers } from "@/data"
import { cn } from "@/lib/utils"

export function Pricing() {
  const [yearly, setYearly] = useState(true)

  return (
    <section id="pricing" className="scroll-mt-24 px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <FadeUp className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-primary">
            Plans
          </p>
          <h2 className="text-display mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            Pricing that scales with your hiring
          </h2>
        </FadeUp>

        <div className="mt-8 flex justify-center">
          <div className="glass inline-flex items-center gap-1 rounded-full p-1">
            <button
              type="button"
              onClick={() => setYearly(false)}
              aria-pressed={!yearly}
              className={cn(
                "cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                !yearly
                  ? "bg-foreground text-background"
                  : "text-foreground/60 hover:text-foreground"
              )}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setYearly(true)}
              aria-pressed={yearly}
              className={cn(
                "cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                yearly
                  ? "bg-foreground text-background"
                  : "text-foreground/60 hover:text-foreground"
              )}
            >
              Yearly · save 17%
            </button>
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {tiers.map((t, i) => {
            const custom = t.monthly === 0
            return (
              <FadeUp key={t.name} delay={i * 0.08} className="h-full">
                <div
                  className={cn(
                    "relative flex h-full flex-col rounded-3xl p-8",
                    t.featured
                      ? "border border-primary/40 bg-card shadow-[0_0_70px_-26px_hsl(262_83%_58%)]"
                      : "glass"
                  )}
                >
                  {t.featured && (
                    <span className="mb-3 inline-flex w-fit rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                      Most popular
                    </span>
                  )}
                  <h3 className="text-xl font-semibold">{t.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{t.blurb}</p>
                  <div className="mt-5 flex items-baseline gap-1">
                    {custom ? (
                      <span className="text-display text-4xl font-semibold">
                        Custom
                      </span>
                    ) : (
                      <>
                        <span className="text-display text-4xl font-semibold">
                          ${yearly ? t.yearly : t.monthly}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          /{yearly ? "yr" : "mo"}
                        </span>
                      </>
                    )}
                  </div>
                  <Button
                    asChild
                    variant={t.featured ? "hero" : "heroSecondary"}
                    className="mt-6 w-full"
                  >
                    <a href="#start">
                      {custom ? "Contact sales" : `Choose ${t.name}`}
                    </a>
                  </Button>
                  <ul className="mt-7 space-y-3 border-t border-white/10 pt-7">
                    {t.perks.map((p) => (
                      <li
                        key={p}
                        className="flex gap-3 text-sm text-foreground/70"
                      >
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeUp>
            )
          })}
        </div>
      </div>
    </section>
  )
}
