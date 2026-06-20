import { useState } from "react"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FadeDown } from "@/components/FadeDown"
import { tiers } from "@/data"
import { cn } from "@/lib/utils"

export function Pricing() {
  const [yearly, setYearly] = useState(true)

  return (
    <section id="pricing" className="scroll-mt-24 px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <FadeDown>
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-primary">
              Pricing
            </p>
          </FadeDown>
          <FadeDown delay={0.1}>
            <h2 className="mt-3 text-4xl font-bold tracking-tight-custom md:text-5xl">
              Start free. Upgrade when it pays off.
            </h2>
          </FadeDown>
        </div>

        <div className="mt-8 flex justify-center">
          <div className="inline-flex items-center gap-1 rounded-full border border-border bg-white p-1">
            <button
              type="button"
              onClick={() => setYearly(false)}
              className={cn(
                "cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                !yearly ? "bg-primary text-white" : "text-muted-foreground"
              )}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setYearly(true)}
              className={cn(
                "cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                yearly ? "bg-primary text-white" : "text-muted-foreground"
              )}
            >
              Yearly · 2 free
            </button>
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {tiers.map((t, i) => (
            <FadeDown key={t.name} delay={i * 0.08}>
              <div
                className={cn(
                  "flex h-full flex-col rounded-3xl border p-8",
                  t.featured
                    ? "border-primary bg-card shadow-lg ring-1 ring-primary/20"
                    : "border-border bg-card"
                )}
              >
                {t.featured && (
                  <span className="mb-3 inline-flex w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                    Most popular
                  </span>
                )}
                <h3 className="text-xl font-bold">{t.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{t.blurb}</p>
                <div className="mt-5 flex items-baseline gap-1">
                  <span className="text-4xl font-bold tracking-tight-custom">
                    {t.monthly === 0 ? "Free" : `$${yearly ? t.yearly : t.monthly}`}
                  </span>
                  {t.monthly !== 0 && (
                    <span className="text-sm text-muted-foreground">
                      /{yearly ? "yr" : "mo"}
                    </span>
                  )}
                </div>
                <Button
                  asChild
                  className={cn(
                    "mt-6 cursor-pointer rounded-full",
                    !t.featured &&
                      "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  )}
                >
                  <a href="#start">Choose {t.name}</a>
                </Button>
                <ul className="mt-7 space-y-3 border-t border-border pt-7">
                  {t.perks.map((p) => (
                    <li
                      key={p}
                      className="flex gap-3 text-sm text-muted-foreground"
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeDown>
          ))}
        </div>
      </div>
    </section>
  )
}
