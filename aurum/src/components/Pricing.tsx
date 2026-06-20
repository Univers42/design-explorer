import { useState } from "react"
import { Check, ArrowRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Reveal } from "@/components/Reveal"
import { cn } from "@/lib/utils"
import { tiers } from "@/data"

export function Pricing() {
  const [yearly, setYearly] = useState(true)

  return (
    <section id="pricing" className="py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            Pricing
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Fees you can see, plans that scale
          </h2>
          <p className="mt-4 text-muted-foreground">
            No hidden spreads. Switch or cancel anytime.
          </p>

          {/* Billing toggle */}
          <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-border bg-card p-1">
            <button
              type="button"
              onClick={() => setYearly(false)}
              className={cn(
                "cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                !yearly ? "bg-secondary text-foreground" : "text-muted-foreground"
              )}
              aria-pressed={!yearly}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setYearly(true)}
              className={cn(
                "flex cursor-pointer items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                yearly ? "bg-secondary text-foreground" : "text-muted-foreground"
              )}
              aria-pressed={yearly}
            >
              Yearly
              <Badge className="bg-pos/15 px-1.5 py-0 text-[10px] text-pos">
                −17%
              </Badge>
            </button>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {tiers.map((t, i) => {
            const isFree = t.monthly === 0 && t.name === "Starter"
            const isCustom = t.name === "Institutional"
            const price = yearly ? t.yearly : t.monthly
            return (
              <Reveal key={t.name} delay={i * 90} className="h-full">
                <Card
                  className={cn(
                    "relative h-full gap-0 overflow-hidden py-0 transition-colors",
                    t.highlight
                      ? "border-primary/60 bg-card shadow-[0_0_50px_-20px_var(--brand-gold)]"
                      : "border-border bg-card/70"
                  )}
                >
                  {t.highlight && (
                    <div
                      aria-hidden
                      className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent"
                    />
                  )}
                  <CardContent className="flex h-full flex-col p-7">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-xl font-bold">{t.name}</h3>
                      {t.highlight && (
                        <Badge className="bg-primary text-primary-foreground">
                          Most popular
                        </Badge>
                      )}
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">{t.blurb}</p>

                    <div className="mt-6 flex items-end gap-1">
                      {isCustom ? (
                        <span className="font-display text-4xl font-bold">
                          Custom
                        </span>
                      ) : isFree ? (
                        <span className="font-display text-4xl font-bold">$0</span>
                      ) : (
                        <>
                          <span className="tnum font-display text-4xl font-bold">
                            ${price}
                          </span>
                          <span className="mb-1 text-sm text-muted-foreground">
                            /{yearly ? "yr" : "mo"}
                          </span>
                        </>
                      )}
                    </div>
                    <p className="mt-2 font-mono text-xs text-muted-foreground">
                      Trading fee: <span className="text-foreground">{t.fee}</span>
                    </p>

                    <Button
                      className="mt-6 w-full cursor-pointer"
                      variant={t.highlight ? "default" : "outline"}
                    >
                      {t.cta}
                      <ArrowRight />
                    </Button>

                    <ul className="mt-7 space-y-3 border-t border-border/70 pt-7">
                      {t.features.map((f) => (
                        <li key={f} className="flex gap-3 text-sm">
                          <Check className="mt-0.5 size-4 shrink-0 text-pos" />
                          <span className="text-muted-foreground">{f}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
