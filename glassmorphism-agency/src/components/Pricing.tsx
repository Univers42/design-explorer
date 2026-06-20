import { Check } from "lucide-react"
import { FadeUp } from "@/components/FadeUp"
import { cn } from "@/lib/utils"
import { pricing } from "@/data"

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-24 px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <FadeUp className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-gradient-brand">
            Pricing
          </p>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            Simple plans, senior talent
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/65">
            Flexible engagements for every stage. No lock-in, cancel anytime.
          </p>
        </FadeUp>

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {pricing.map((plan, i) => (
            <FadeUp key={plan.name} delay={i * 0.08} className="h-full">
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-3xl p-8 transition-transform duration-300 hover:-translate-y-1",
                  plan.featured
                    ? "border border-g2/40 bg-card glow-purple"
                    : "glass"
                )}
              >
                {plan.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full brand-gradient px-3 py-1 text-xs font-semibold text-white">
                    Most popular
                  </span>
                )}
                <h3 className="text-lg font-semibold">{plan.name}</h3>
                <div className="mt-4 flex items-baseline gap-1.5">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-sm text-white/50">{plan.cadence}</span>
                </div>
                <p className="mt-3 text-[15px] text-white/60">{plan.desc}</p>

                <ul className="mt-6 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-g2/15 text-g1">
                        <Check className="size-3" />
                      </span>
                      <span className="text-white/75">{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={cn(
                    "mt-8 inline-flex cursor-pointer items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2",
                    plan.featured
                      ? "brand-gradient text-white focus-visible:ring-white/70"
                      : "border border-white/15 bg-white/5 text-white hover:bg-white/10 focus-visible:ring-g2/60"
                  )}
                >
                  {plan.cta}
                </a>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
