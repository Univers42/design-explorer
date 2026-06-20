import { Check } from "lucide-react"
import { PLANS } from "@/data"
import { Button } from "./ui/button"

const HEAD: Record<string, string> = {
  cyan: "text-cyan",
  magenta: "text-magenta",
  gold: "text-gold",
}

export function Plans() {
  return (
    <section id="plans" className="border-b-4 border-ink bg-night py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 text-center">
          <span className="font-pixel text-[10px] uppercase text-magenta">
            ▣ Choose your credits
          </span>
          <h2 className="mt-5 font-pixel text-2xl text-paper pix-text-shadow sm:text-3xl">
            PICK A <span className="text-gold">PLAN</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl font-terminal text-2xl text-[#c9bdf0]">
            No subscriptions traps. Cancel any time — keep every pixel you earned.
          </p>
        </div>

        <div className="grid items-start gap-8 md:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={
                "relative border-4 border-ink bg-void p-7 " +
                (plan.featured
                  ? "pix-shadow-lg md:-translate-y-3 md:scale-[1.02]"
                  : "pix-shadow")
              }
            >
              {plan.featured && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 border-4 border-ink bg-magenta px-3 py-1.5 font-pixel text-[8px] uppercase text-ink pix-shadow">
                  ★ Best score
                </span>
              )}
              <h3 className={"font-pixel text-base uppercase " + HEAD[plan.color]}>
                {plan.name}
              </h3>
              <p className="mt-3 font-terminal text-lg text-[#9a8fc0]">
                {plan.blurb}
              </p>
              <div className="mt-6 flex items-end gap-2">
                <span className="font-pixel text-3xl text-paper">
                  {plan.price}
                </span>
                <span className="mb-1 font-terminal text-lg text-[#9a8fc0]">
                  / mo
                </span>
              </div>

              <ul className="mt-7 space-y-3">
                {plan.perks.map((perk) => (
                  <li
                    key={perk}
                    className="flex items-start gap-3 font-terminal text-xl text-[#d9cffa]"
                  >
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center border-2 border-ink bg-lime text-ink">
                      <Check className="size-3" strokeWidth={4} />
                    </span>
                    {perk}
                  </li>
                ))}
              </ul>

              <Button
                asChild
                variant={plan.featured ? "default" : "outline"}
                size="lg"
                className="mt-8 w-full"
              >
                <a href="#contact">
                  {plan.price === "$0" ? "Start free" : "Choose " + plan.name}
                </a>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
