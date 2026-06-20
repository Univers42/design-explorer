import { Check } from "lucide-react"
import { FadeUp } from "./FadeUp"
import { PLANS } from "@/data"
import { cn } from "@/lib/utils"

export function Pricing() {
  return (
    <section id="pricing" className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <FadeUp className="mx-auto mb-14 max-w-2xl text-center">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-y2k-cyan glow-cyan">
          // pick a plan
        </span>
        <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
          <span className="text-chrome">Plans that</span>{" "}
          <span className="text-iris">level up</span>
        </h2>
        <p className="mt-4 text-y2k-lilac/80">
          Start free. Upgrade when the crew gets loud.
        </p>
      </FadeUp>

      <div className="grid items-stretch gap-6 lg:grid-cols-3">
        {PLANS.map((plan, i) => (
          <FadeUp key={plan.name} delay={i * 0.08} className="h-full">
            <div
              className={cn(
                "relative flex h-full flex-col rounded-3xl p-7 transition-transform duration-300 hover:-translate-y-1.5",
                plan.featured
                  ? "ring-2 ring-y2k-pink shadow-[0_0_40px_-8px_rgba(255,78,205,0.6)]"
                  : "card-holo"
              )}
              style={
                plan.featured
                  ? {
                      background:
                        "linear-gradient(160deg, rgba(255,78,205,0.22), rgba(157,75,255,0.16) 55%, rgba(0,240,255,0.18))",
                      border: "1px solid rgba(255,255,255,0.25)",
                    }
                  : undefined
              }
            >
              {plan.featured && (
                <span className="btn-y2k absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-4 py-1 font-display text-[10px] font-bold uppercase tracking-widest text-white">
                  Most popular
                </span>
              )}
              <h3 className="font-display text-xl font-bold uppercase tracking-wider text-white">
                {plan.name}
              </h3>
              <p className="mt-1 text-sm text-y2k-lilac/70">{plan.blurb}</p>
              <div className="mt-5 flex items-end gap-2">
                <span className="font-display text-5xl font-black text-chrome">{plan.price}</span>
                <span className="pb-1.5 text-xs uppercase tracking-wider text-y2k-lilac/60">
                  {plan.cadence}
                </span>
              </div>

              <ul className="mt-6 flex-1 space-y-3">
                {plan.perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-2.5 text-sm text-y2k-lilac/90">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-y2k-mint/20">
                      <Check className="size-3 text-y2k-mint" />
                    </span>
                    {perk}
                  </li>
                ))}
              </ul>

              <a
                href="#signup"
                className={cn(
                  "mt-7 inline-flex w-full cursor-pointer items-center justify-center rounded-full px-6 py-3 font-display text-sm font-bold uppercase tracking-wider transition-transform hover:scale-[1.03] active:scale-95",
                  plan.featured
                    ? "btn-y2k text-white"
                    : "btn-cyan text-y2k-ink"
                )}
              >
                {plan.cta}
              </a>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}
