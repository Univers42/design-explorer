import { useState } from "react"
import { Check } from "lucide-react"
import { FadeUp } from "@/components/FadeUp"
import { cn } from "@/lib/utils"
import { tiers } from "@/data"

export function Pricing() {
  const [yearly, setYearly] = useState(false)

  return (
    <section id="pricing" className="scroll-mt-24 px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <FadeUp className="text-center">
          <p className="font-mono text-sm uppercase tracking-[0.2em] neon-cyan">
            // engagements
          </p>
          <h2 className="mt-4 font-display text-4xl font-medium tracking-tight md:text-5xl">
            Plug into the mainframe
          </h2>

          {/* Billing toggle */}
          <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-card p-1">
            <button
              type="button"
              onClick={() => setYearly(false)}
              className={cn(
                "cursor-pointer rounded-full px-4 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors",
                !yearly ? "bg-magenta text-primary-foreground" : "text-foreground/60"
              )}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setYearly(true)}
              className={cn(
                "cursor-pointer rounded-full px-4 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors",
                yearly ? "bg-magenta text-primary-foreground" : "text-foreground/60"
              )}
            >
              Yearly
              <span className="ml-1.5 text-cyan">-17%</span>
            </button>
          </div>
        </FadeUp>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {tiers.map((t, i) => {
            const custom = t.monthly === 0
            const price = yearly ? t.yearly : t.monthly
            return (
              <FadeUp key={t.name} delay={i * 0.08}>
                <div
                  className={cn(
                    "relative flex h-full flex-col rounded-2xl border bg-card p-7 transition-colors",
                    t.featured
                      ? "border-magenta/50 glow-magenta"
                      : "border-white/10 hover:border-white/20"
                  )}
                >
                  {t.featured && (
                    <span className="absolute -top-3 left-7 rounded-full bg-magenta px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-primary-foreground">
                      Most chosen
                    </span>
                  )}
                  <h3 className="font-display text-xl font-medium">{t.name}</h3>
                  <p className="mt-2 text-sm text-foreground/55">{t.blurb}</p>

                  <div className="mt-6 flex items-end gap-1">
                    {custom ? (
                      <span className="font-display text-4xl font-medium">
                        Let&rsquo;s talk
                      </span>
                    ) : (
                      <>
                        <span className="font-display text-4xl font-medium">
                          ${price}k
                        </span>
                        <span className="mb-1 font-mono text-sm text-foreground/45">
                          /{yearly ? "yr" : "mo"}
                        </span>
                      </>
                    )}
                  </div>

                  <ul className="mt-6 space-y-3">
                    {t.perks.map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-sm">
                        <Check className="mt-0.5 size-4 shrink-0 text-cyan" />
                        <span className="text-foreground/75">{p}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className={cn(
                      "mt-8 inline-flex cursor-pointer items-center justify-center rounded-full px-5 py-2.5 font-mono text-sm uppercase tracking-wider transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                      t.featured
                        ? "bg-magenta text-primary-foreground hover:glow-magenta"
                        : "border border-white/15 bg-white/5 text-foreground hover:border-cyan/50 hover:text-cyan"
                    )}
                  >
                    {custom ? "Book a call" : "Start here"}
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
