import { useState } from "react"
import { Check } from "lucide-react"
import { FadeUp } from "@/components/FadeUp"
import { LiquidBg } from "@/components/LiquidBg"
import { TIERS } from "@/data"
import { cn } from "@/lib/utils"

export function Rewards() {
  const [annual, setAnnual] = useState(true)

  return (
    <section id="rewards" className="relative px-6 py-24 md:py-32">
      <LiquidBg />
      <div className="mx-auto max-w-[88rem]">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-iris-violet">
            Rewards
          </p>
          <h2
            className="font-display text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl"
            style={{ letterSpacing: "-0.03em" }}
          >
            Pick the dollar that fits your flow.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            No fees to hold, no fees to send. The only thing that changes is how
            hard your balance works.
          </p>

          {/* Glass toggle */}
          <div className="glass mx-auto mt-8 inline-flex items-center gap-1 rounded-full p-1">
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={cn(
                "cursor-pointer rounded-full px-5 py-2 text-sm font-medium transition-all duration-300",
                annual
                  ? "bg-foreground text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Annual rate
            </button>
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={cn(
                "cursor-pointer rounded-full px-5 py-2 text-sm font-medium transition-all duration-300",
                !annual
                  ? "bg-foreground text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Monthly est.
            </button>
          </div>
        </FadeUp>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {TIERS.map((t, i) => {
            const monthly =
              t.apy.endsWith("%") &&
              `${(parseFloat(t.apy) / 12).toFixed(2)}%`
            const display = annual
              ? t.apy
              : monthly
                ? monthly
                : t.apy
            return (
              <FadeUp key={t.name} delay={i * 0.1}>
                <div
                  className={cn(
                    "relative flex h-full flex-col rounded-[2rem] p-8 transition-transform duration-500 hover:-translate-y-2",
                    t.highlight
                      ? "glass-strong ring-2 ring-iris-violet/40"
                      : "glass"
                  )}
                >
                  {t.highlight && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-foreground px-4 py-1 text-xs font-semibold uppercase tracking-wider text-primary-foreground">
                      Most popular
                    </span>
                  )}
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    {t.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {t.blurb}
                  </p>
                  <div className="mt-6 flex items-baseline gap-2">
                    <span
                      className={cn(
                        "font-display text-5xl font-bold",
                        t.highlight ? "text-iris" : "text-foreground"
                      )}
                      style={{ letterSpacing: "-0.03em" }}
                    >
                      {display}
                    </span>
                    {t.apy.endsWith("%") && (
                      <span className="text-sm text-muted-foreground">
                        {annual ? "APY" : "/mo est."}
                      </span>
                    )}
                  </div>

                  <ul className="mt-7 flex flex-1 flex-col gap-3">
                    {t.perks.map((p) => (
                      <li
                        key={p}
                        className="flex items-start gap-3 text-sm text-foreground/80"
                      >
                        <span className="glass-strong mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full">
                          <Check className="h-3 w-3 text-iris-violet" />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#join"
                    className={cn(
                      "liquid-btn mt-8 inline-flex w-full cursor-pointer items-center justify-center rounded-full px-6 py-3 text-base font-medium transition-colors duration-300",
                      t.highlight
                        ? "bg-foreground text-primary-foreground hover:bg-foreground/90"
                        : "glass-strong text-foreground hover:bg-white/70"
                    )}
                  >
                    {t.cta}
                  </a>
                </div>
              </FadeUp>
            )
          })}
        </div>
      </div>
    </section>
  )
}
