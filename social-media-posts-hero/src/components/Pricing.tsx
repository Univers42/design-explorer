import { Check } from "lucide-react"
import { plans } from "@/data"
import { Button } from "@/components/ui/button"
import { Tape, ScribbleUnderline } from "@/components/Doodles"
import { cn } from "@/lib/utils"

export function Pricing() {
  return (
    <section id="pricing" className="relative px-4 py-20 sm:px-6 scroll-mt-24">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-marker text-2xl text-accent">pick a pencil</p>
          <h2 className="font-hand relative mt-1 inline-block text-4xl font-bold text-ink sm:text-5xl">
            Plans for every sketchbook
            <ScribbleUnderline className="absolute -bottom-3 left-1/2 h-5 w-56 -translate-x-1/2 text-primary" />
          </h2>
          <p className="mx-auto mt-7 font-body text-xl text-ink-soft">
            No contracts, no fine print drawn in invisible ink. Cancel anytime.
          </p>
        </div>

        <div className="mt-16 grid items-start gap-8 md:grid-cols-3">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={cn(
                "wobble ink-border-3 relative flex flex-col bg-card p-7",
                plan.featured
                  ? "ink-shadow-lg z-10 md:-mt-4 md:scale-[1.03]"
                  : "ink-shadow",
                i === 0 ? "rot-l" : i === 2 ? "rot-r" : ""
              )}
            >
              {plan.featured && (
                <>
                  <Tape className="absolute -left-3 -top-4 rot-l2" />
                  <span className="wobble-pill ink-border absolute -top-4 right-5 bg-primary px-3 py-1 font-hand text-sm font-bold text-primary-foreground rot-r">
                    most loved ♥
                  </span>
                </>
              )}

              <span
                className="ink-border w-fit rounded-[16px_10px_16px_10px] px-3 py-1 font-hand text-lg font-bold text-ink"
                style={{ background: plan.color }}
              >
                {plan.name}
              </span>

              <div className="mt-4 flex items-end gap-1">
                <span className="font-hand text-5xl font-bold text-ink">
                  {plan.price}
                </span>
                <span className="mb-1.5 font-body text-lg text-ink-soft">
                  {plan.cadence}
                </span>
              </div>
              <p className="mt-2 font-body text-lg text-ink-soft">{plan.blurb}</p>

              <ul className="mt-5 flex-1 space-y-2.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 font-body text-lg text-ink">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full ink-border bg-mint">
                      <Check className="size-3.5 text-ink" strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <Button
                asChild
                variant={plan.featured ? "default" : "outline"}
                className="mt-7 w-full"
              >
                <a href="#start">{plan.cta}</a>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
