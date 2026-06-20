import { Check } from "lucide-react"
import { FadeIn } from "./FadeIn"
import { PLANS } from "@/data"
import { cn } from "@/lib/utils"

function scrollToContact() {
  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth", block: "start" })
}

export function Pricing() {
  return (
    <section id="pricing" className="relative bg-stage-2 py-24 md:py-36">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <FadeIn>
          <div className="text-center">
            <p className="flex items-center justify-center gap-3 text-sm uppercase tracking-[0.3em] text-ink-dim">
              <span className="h-px w-10 bg-line-strong" /> Price{" "}
              <span className="h-px w-10 bg-line-strong" />
            </p>
            <h2 className="silver-text-soft mx-auto mt-6 max-w-3xl text-4xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-5xl md:text-6xl">
              Engagements that fit the brief
            </h2>
          </div>
        </FadeIn>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {PLANS.map((plan, i) => (
            <FadeIn key={plan.id} delay={i * 0.08}>
              <article
                className={cn(
                  "relative flex h-full flex-col rounded-stage p-8 transition-all duration-300 md:p-10",
                  plan.featured
                    ? "border border-silver-hi/40 bg-panel shadow-orbit"
                    : "panel-edge bg-stage hover:bg-panel"
                )}
              >
                {plan.featured && (
                  <span className="silver-text absolute -top-3 left-1/2 -translate-x-1/2 rounded-full border border-silver-hi/40 bg-stage px-4 py-1 text-xs font-semibold uppercase tracking-wider">
                    Most popular
                  </span>
                )}
                <h3 className="text-sm font-medium uppercase tracking-wider text-ink-dim">
                  {plan.name}
                </h3>
                <div className="mt-4 flex items-end gap-2">
                  <span className="silver-text text-5xl font-black">{plan.price}</span>
                  <span className="mb-1.5 text-sm text-ink-dim">{plan.cadence}</span>
                </div>
                <p className="mt-4 font-light leading-relaxed text-ink-dim">
                  {plan.blurb}
                </p>

                <ul className="mt-8 flex-1 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm text-ink/90">
                      <Check
                        className={cn(
                          "mt-0.5 h-4 w-4 shrink-0",
                          plan.featured ? "text-silver-hi" : "text-ink-dim"
                        )}
                        strokeWidth={2.5}
                      />
                      {f}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={scrollToContact}
                  className={cn(
                    "mt-8 w-full cursor-pointer rounded-full px-6 py-3 text-sm font-semibold uppercase tracking-wider transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-silver-hi",
                    plan.featured
                      ? "bg-silver-hi text-stage hover:bg-ink"
                      : "border border-line-strong bg-transparent text-ink hover:border-silver-hi/60 hover:bg-panel-2"
                  )}
                >
                  Start a project
                </button>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
