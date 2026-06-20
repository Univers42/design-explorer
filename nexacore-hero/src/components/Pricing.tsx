import { Check } from "lucide-react"
import { PLANS } from "@/data"
import { FadeUp } from "./FadeUp"
import { cn } from "@/lib/utils"

export function Pricing() {
  const scrollToContact = () =>
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="pricing" className="relative px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <span className="grad-brass sk-gloss sk-raised inline-block rounded-full px-4 py-1 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-[#2a1d09]">
            Pricing
          </span>
          <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-foreground sk-engrave sm:text-5xl">
            Pick your operating tier
          </h2>
        </FadeUp>

        <div className="mt-14 grid items-stretch gap-5 lg:grid-cols-3">
          {PLANS.map((plan, i) => (
            <FadeUp key={plan.name} delay={i * 0.07} className="h-full">
              <div
                className={cn(
                  "flex h-full flex-col rounded-[1.6rem] border p-7 tex-noise",
                  plan.accent
                    ? "tex-leather sk-raised border-black/30"
                    : "tex-brushed sk-raised sk-gloss border-black/10"
                )}
              >
                {plan.accent && (
                  <span className="grad-brass sk-gloss sk-key mb-4 self-start rounded-full px-3 py-1 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-[#2a1d09]">
                    Most Chosen
                  </span>
                )}
                <h3
                  className={cn(
                    "font-display text-2xl font-bold",
                    plan.accent ? "text-[#f6f1e4] sk-emboss-dark" : "text-foreground sk-engrave"
                  )}
                >
                  {plan.name}
                </h3>
                <p className={cn("mt-1 text-sm", plan.accent ? "text-[#cfc6b0]" : "text-muted")}>
                  {plan.blurb}
                </p>
                <div className="mt-5 flex items-end gap-1">
                  <span
                    className={cn(
                      "font-display text-4xl font-bold",
                      plan.accent ? "text-brass-light sk-emboss-dark" : "text-foreground sk-engrave"
                    )}
                  >
                    {plan.price}
                  </span>
                  <span className={cn("pb-1 text-sm", plan.accent ? "text-[#cfc6b0]" : "text-muted")}>
                    {plan.cadence}
                  </span>
                </div>

                <ul className="mt-6 flex-1 space-y-3">
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      className={cn(
                        "flex items-start gap-2.5 text-sm",
                        plan.accent ? "text-[#e7ddc6]" : "text-foreground/80"
                      )}
                    >
                      <span className="grad-brass sk-gloss mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-[#2a1d09]">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={scrollToContact}
                  className={cn(
                    "mt-7 cursor-pointer rounded-2xl px-6 py-3.5 text-sm font-bold transition active:translate-y-px active:sk-key-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass",
                    plan.accent
                      ? "grad-brass sk-gloss sk-key tex-noise text-[#2a1d09]"
                      : "grad-steel sk-gloss sk-key tex-noise text-[#2a281f]"
                  )}
                >
                  {plan.price === "Custom" ? "Talk to an architect" : "Start with " + plan.name}
                </button>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
