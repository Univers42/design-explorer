import { Check, ArrowUpRight } from "lucide-react"
import { FadeUp } from "./FadeUp"
import { plans } from "@/data"
import { cn } from "@/lib/utils"

export function Pricing() {
  const go = () =>
    document.querySelector("#connect")?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="journal" className="relative mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12">
      <FadeUp className="mx-auto max-w-2xl text-center">
        <span className="text-sm font-medium uppercase tracking-[0.2em] text-aurora-cyan">
          Engagements
        </span>
        <h2 className="mt-4 text-4xl font-medium leading-[1.05] text-ink sm:text-5xl">
          Plug in a team that ships in light.
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-ink-dim">
          Transparent, outcome-led pricing. Pause or scale any time.
        </p>
      </FadeUp>

      <div className="mt-14 grid items-stretch gap-5 lg:grid-cols-3">
        {plans.map((plan, i) => (
          <FadeUp key={plan.name} delay={i * 0.08} className="h-full">
            <div
              className={cn(
                "relative flex h-full flex-col rounded-aurora p-8",
                plan.highlight ? "ring-aurora glass" : "glass-soft"
              )}
            >
              {plan.highlight && (
                <span className="aurora-cta absolute -top-3 left-8 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                  Most loved
                </span>
              )}
              <h3 className="text-xl font-semibold tracking-tight text-ink">{plan.name}</h3>
              <p className="mt-1 text-[14px] text-ink-dim">{plan.tagline}</p>

              <div className="mt-6 flex items-end gap-1">
                <span className={cn("text-4xl font-semibold tracking-tight", plan.highlight ? "text-aurora" : "text-ink")}>
                  {plan.price}
                </span>
                {plan.cadence && (
                  <span className="pb-1 text-sm text-ink-faint">{plan.cadence}</span>
                )}
              </div>

              <ul className="mt-7 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-[15px] text-ink-dim">
                    <Check className="mt-0.5 size-4 shrink-0 text-aurora-cyan" />
                    {f}
                  </li>
                ))}
              </ul>

              <button
                onClick={go}
                className={cn(
                  "group mt-8 flex cursor-pointer items-center justify-center gap-2 rounded-full py-3 text-sm font-medium transition-all",
                  plan.highlight
                    ? "aurora-cta text-white"
                    : "bg-white/5 text-ink ring-1 ring-white/10 hover:bg-white/10"
                )}
              >
                {plan.price === "Let's talk" ? "Book a call" : "Get started"}
                <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:-rotate-45" />
              </button>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}
