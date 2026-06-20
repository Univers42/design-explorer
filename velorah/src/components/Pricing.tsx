import { Check } from "lucide-react"
import { plans } from "@/data"
import { cn } from "@/lib/utils"
import { FadeUp } from "./FadeUp"

export function Pricing() {
  return (
    <section id="journal-pricing" className="relative overflow-hidden py-28">
      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8">
        <FadeUp>
          <div className="text-center">
            <p className="mb-3 text-sm tracking-[0.2em] text-aurora-violet uppercase">
              Engagements
            </p>
            <h2 className="mx-auto max-w-2xl text-balance text-4xl leading-[1.05] sm:text-6xl">
              Pick the <span className="aurora-text">light</span> that fits.
            </h2>
          </div>
        </FadeUp>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {plans.map((p, i) => (
            <FadeUp key={p.name} delay={i * 0.07}>
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-3xl p-8",
                  p.featured
                    ? "liquid-glass ring-1 ring-aurora-cyan/40"
                    : "aurora-card"
                )}
              >
                {p.featured && (
                  <span className="aurora-ribbon absolute -top-3 left-1/2 -translate-x-1/2 rounded-full px-4 py-1 text-xs font-medium text-[#03142b]">
                    Most chosen
                  </span>
                )}
                <h3 className="text-3xl">{p.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.tagline}</p>
                <div className="mt-6 flex items-end gap-1">
                  <span className="aurora-text font-display text-5xl">
                    {p.price}
                  </span>
                  <span className="pb-1 text-sm text-muted-foreground">
                    {p.cadence}
                  </span>
                </div>
                <ul className="mt-6 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <Check className="mt-0.5 size-4 shrink-0 text-aurora-green" />
                      <span className="text-muted-foreground">{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#reach"
                  className={cn(
                    "glass-pill mt-8 inline-flex cursor-pointer items-center justify-center px-6 py-3.5 text-sm font-medium transition-transform hover:scale-[1.02]",
                    p.featured
                      ? "aurora-ribbon text-[#03142b]"
                      : "liquid-glass text-foreground"
                  )}
                >
                  {p.cta}
                </a>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
