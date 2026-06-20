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
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-pink">
            Pricing
          </p>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            Plans that scale with your output
          </h2>
        </FadeUp>

        <div className="mt-8 flex justify-center">
          <div className="glass inline-flex items-center gap-1 rounded-full p-1">
            <button
              type="button"
              onClick={() => setYearly(false)}
              className={cn(
                "cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                !yearly ? "bg-white text-[#0F172A]" : "text-white/60"
              )}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setYearly(true)}
              className={cn(
                "cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                yearly ? "bg-white text-[#0F172A]" : "text-white/60"
              )}
            >
              Yearly · 2 free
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
                      ? "border border-pink/40 bg-card shadow-[0_0_60px_-24px_var(--pink)]"
                      : "glass"
                  )}
                >
                  {t.featured && (
                    <span className="mb-3 inline-flex w-fit rounded-full bg-gradient-to-r from-pink to-blue px-3 py-1 text-xs font-semibold text-white">
                      Most popular
                    </span>
                  )}
                  <h3 className="text-xl font-semibold">{t.name}</h3>
                  <p className="mt-1 text-sm text-white/55">{t.blurb}</p>
                  <div className="mt-5 flex items-baseline gap-1">
                    {custom ? (
                      <span className="text-4xl font-semibold">Custom</span>
                    ) : (
                      <>
                        <span className="text-4xl font-semibold">
                          ${yearly ? t.yearly : t.monthly}
                        </span>
                        <span className="text-sm text-white/55">
                          /{yearly ? "yr" : "mo"}
                        </span>
                      </>
                    )}
                  </div>
                  <Button
                    asChild
                    className={cn(
                      "mt-6 cursor-pointer rounded-full",
                      t.featured
                        ? "bg-gradient-to-r from-pink to-blue text-white hover:opacity-90"
                        : "bg-white/10 text-white hover:bg-white/15"
                    )}
                  >
                    <a href="#start">{custom ? "Contact sales" : `Choose ${t.name}`}</a>
                  </Button>
                  <ul className="mt-7 space-y-3 border-t border-white/10 pt-7">
                    {t.perks.map((p) => (
                      <li key={p} className="flex gap-3 text-sm text-white/65">
                        <Check className="mt-0.5 size-4 shrink-0 text-pink" />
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
