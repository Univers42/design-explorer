import { useState } from "react"
import { Check, Sparkles } from "lucide-react"
import { motion } from "motion/react"
import { plans, type BillingMode } from "@/data"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

/** Small inline SVG "plant" — replaces the spec's external tree image. */
function Plant({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      aria-hidden
      fill="none"
    >
      <path d="M60 120V58" stroke="var(--primary)" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M60 64C60 64 40 60 34 44C50 44 60 64 60 64Z"
        fill="var(--accent)"
        opacity="0.9"
      />
      <path
        d="M60 72C60 72 80 66 88 50C70 48 60 72 60 72Z"
        fill="var(--primary)"
        opacity="0.85"
      />
      <path
        d="M60 86C60 86 44 84 38 72C52 70 60 86 60 86Z"
        fill="var(--accent)"
        opacity="0.7"
      />
      <ellipse cx="60" cy="114" rx="26" ry="6" fill="var(--primary)" opacity="0.12" />
    </svg>
  )
}

const CornerDots = () => (
  <>
    <span className="pointer-events-none absolute left-3 top-3 size-1.5 rounded-full bg-foreground/15" />
    <span className="pointer-events-none absolute right-3 top-3 size-1.5 rounded-full bg-foreground/15" />
    <span className="pointer-events-none absolute bottom-3 left-3 size-1.5 rounded-full bg-foreground/15" />
    <span className="pointer-events-none absolute bottom-3 right-3 size-1.5 rounded-full bg-foreground/15" />
  </>
)

export function Pricing() {
  const [mode, setMode] = useState<BillingMode>("hourly")

  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="pricing" className="scroll-mt-20 py-20 md:py-28">
      <div className="shell">
        {/* header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="fade-up eyebrow text-muted-foreground" style={{ animationDelay: "0s" }}>
            Pricing
          </p>
          <h2
            className="fade-up mt-3 font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl"
            style={{ animationDelay: "0.08s" }}
          >
            What package fits{" "}
            <em className="font-display italic text-muted-foreground">you?</em>
          </h2>
          <p
            className="fade-up mx-auto mt-4 max-w-md text-muted-foreground"
            style={{ animationDelay: "0.16s" }}
          >
            Two plans, no maze of tiers. Switch the toggle to compare hourly with a
            done-for-you sprint and lock in the lower rate.
          </p>

          {/* billing toggle — conversion: surface the discount */}
          <div
            className="fade-up mt-8 inline-flex items-center gap-1 rounded-full border-2 border-foreground/10 bg-card p-1"
            style={{ animationDelay: "0.24s" }}
            role="tablist"
            aria-label="Billing mode"
          >
            {(
              [
                { id: "hourly", label: "Hourly" },
                { id: "project", label: "Fixed sprint" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                role="tab"
                aria-selected={mode === opt.id}
                onClick={() => setMode(opt.id)}
                className={cn(
                  "relative cursor-pointer rounded-full px-5 py-2 text-sm font-semibold transition-colors",
                  mode === opt.id ? "text-accent-foreground" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {mode === opt.id && (
                  <motion.span
                    layoutId="billing-pill"
                    className="absolute inset-0 -z-0 rounded-full bg-[var(--accent)]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {opt.label}
                  {opt.id === "project" && (
                    <span
                      className={cn(
                        "rounded-full px-1.5 py-0.5 text-[0.6rem] font-bold",
                        mode === "project"
                          ? "bg-primary text-primary-foreground"
                          : "bg-[var(--urgency)]/15 text-[var(--urgency)]"
                      )}
                    >
                      save 20%
                    </span>
                  )}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* grid wrapper (spec: muted panel holding the cards) */}
        <div className="mx-auto mt-12 max-w-4xl rounded-[28px] bg-muted p-4 sm:p-5">
          <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
            {plans.map((plan, idx) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                  "group relative flex flex-col overflow-hidden rounded-3xl border-2 bg-card p-6 transition-all duration-300 hover:-translate-y-1.5 sm:p-7",
                  plan.popular
                    ? "border-accent shadow-[0_24px_60px_-24px_var(--accent-glow)]"
                    : "border-foreground/10 shadow-[0_2px_12px_rgba(12,42,31,0.04)] hover:shadow-[0_18px_44px_-18px_rgba(12,42,31,0.25)]"
                )}
              >
                <CornerDots />

                {plan.popular && (
                  <span className="mb-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-xs font-bold text-[var(--accent)]">
                    <Sparkles className="size-3.5" /> Most popular
                  </span>
                )}

                <div className="relative z-10">
                  <h3 className="text-xl font-semibold tracking-tight text-foreground">
                    {plan.name}
                  </h3>
                  <p className="mt-0.5 text-sm text-muted-foreground">{plan.tagline}</p>
                </div>

                {/* price w/ flip animation on mode change */}
                <div className="relative z-10 mt-5 flex min-h-[76px] items-baseline gap-2 border-b border-foreground/10 pb-4">
                  <span key={`${plan.id}-${mode}`} className="price-flip font-price text-6xl leading-none text-foreground">
                    {plan.price[mode]}
                  </span>
                  <span className="text-sm font-light text-muted-foreground">
                    {plan.unit[mode]}
                  </span>
                </div>

                <ul className="relative z-10 mt-5 space-y-3 border-b border-foreground/10 pb-5">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-foreground/85">
                      <span className="grid size-5 shrink-0 place-items-center rounded-full bg-[var(--accent)]/25 text-[var(--accent-foreground)]">
                        <Check className="size-3" />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <p className="relative z-10 mt-5 max-w-[15rem] text-sm leading-relaxed text-muted-foreground">
                  {plan.popular
                    ? "Perfect if you need continuous conversion work, testing and reporting across your whole funnel."
                    : 'Perfect if you\'re looking to build a dashboard, app, etc. and get it "done-right" once.'}
                </p>

                <Button
                  variant={plan.popular ? "cta" : "outline"}
                  className={cn("relative z-10 mt-8 w-fit", plan.popular && "pulse-cta")}
                  onClick={() => go("#cta")}
                >
                  {plan.cta}
                </Button>

                <Plant className="pointer-events-none absolute -bottom-1 right-4 z-0 w-24 opacity-90 transition-transform duration-500 group-hover:-translate-y-1 group-hover:-rotate-2" />
              </motion.div>
            ))}
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Not sure which to pick?{" "}
          <button
            onClick={() => go("#cta")}
            className="cursor-pointer font-semibold text-foreground underline decoration-[var(--accent)] decoration-2 underline-offset-4 hover:text-primary"
          >
            Get a free recommendation
          </button>{" "}
          in 2 minutes.
        </p>
      </div>
    </section>
  )
}
