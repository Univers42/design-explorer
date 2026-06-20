import * as React from "react"
import { Check, Star } from "lucide-react"
import { motion } from "motion/react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Reveal } from "@/components/Reveal"
import { BookDemoDialog } from "@/components/BookDemoDialog"
import { plans } from "@/lib/data"
import { cn } from "@/lib/utils"

export function Pricing() {
  const [annual, setAnnual] = React.useState(true)

  function scrollToDemo() {
    document.querySelector("#cta")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="pricing" className="border-t border-border bg-muted/40 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Badge variant="brand" className="mb-4">Pricing</Badge>
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            One simple price, every app included
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Per active user, per month. Start free, upgrade when you're ready. No hidden fees.
          </p>
        </Reveal>

        {/* Toggle */}
        <div className="mt-8 flex items-center justify-center gap-3">
          <span className={cn("text-sm font-semibold", !annual ? "text-foreground" : "text-muted-foreground")}>
            Monthly
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={annual}
            aria-label="Toggle annual billing"
            onClick={() => setAnnual((a) => !a)}
            className={cn(
              "relative inline-flex h-7 w-12 items-center rounded-full transition-colors cursor-pointer focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none",
              annual ? "bg-accent" : "bg-slate-300"
            )}
          >
            <span
              className={cn(
                "inline-block size-5 transform rounded-full bg-white shadow transition-transform",
                annual ? "translate-x-6" : "translate-x-1"
              )}
            />
          </button>
          <span className={cn("text-sm font-semibold", annual ? "text-foreground" : "text-muted-foreground")}>
            Annual
          </span>
          <Badge variant="success" className="ml-1">Save 20%</Badge>
        </div>

        {/* Tiers */}
        <div className="mt-12 grid items-start gap-6 lg:grid-cols-3">
          {plans.map((plan, i) => {
            const price = annual ? plan.annual : plan.monthly
            const isDemo = plan.cta === "Book a demo"
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className={cn(
                  "relative flex flex-col rounded-2xl border bg-card p-7 shadow-sm",
                  plan.popular
                    ? "border-accent shadow-[var(--shadow-lift)] lg:-mt-4 lg:mb-4 ring-1 ring-accent/30"
                    : "border-border"
                )}
              >
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 gap-1 bg-accent">
                    <Star className="size-3 fill-current" />
                    Most popular
                  </Badge>
                )}
                <h3 className="text-lg font-bold text-foreground">{plan.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{plan.tagline}</p>

                <div className="mt-5 flex items-end gap-1">
                  <span className="text-4xl font-extrabold tabular-nums text-foreground">
                    ${price}
                  </span>
                  <span className="mb-1 text-sm text-muted-foreground">
                    {price === 0 ? "forever" : "/ user / mo"}
                  </span>
                </div>
                {price !== 0 && annual && (
                  <p className="mt-1 text-xs text-success">Billed annually — 2 months free</p>
                )}
                {price === 0 && <p className="mt-1 text-xs text-muted-foreground">Up to 5 users</p>}

                {isDemo ? (
                  <BookDemoDialog>
                    <Button
                      variant={plan.popular ? "brand" : "outline"}
                      size="lg"
                      className="mt-6 w-full"
                    >
                      {plan.cta}
                    </Button>
                  </BookDemoDialog>
                ) : (
                  <Button
                    variant={plan.popular ? "brand" : "outline"}
                    size="lg"
                    className="mt-6 w-full"
                    onClick={scrollToDemo}
                  >
                    {plan.cta}
                  </Button>
                )}

                <ul className="mt-7 space-y-3 border-t border-border pt-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-success/10">
                        <Check className="size-3.5 text-success" />
                      </span>
                      <span className="text-foreground/90">{f}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>
        <p className="mt-8 text-center text-sm text-muted-foreground">
          All plans include unlimited records, mobile apps and automatic updates.
        </p>
      </div>
    </section>
  )
}
