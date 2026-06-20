import { Check } from "lucide-react"
import { PLANS } from "@/data"
import { Button } from "@/components/ui/button"
import { FadeUp } from "@/components/FadeUp"
import { cn } from "@/lib/utils"

export function Pricing() {
  const go = () =>
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="pricing" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <span className="neu-inset-sm inline-flex rounded-full px-4 py-2 text-[13px] font-semibold text-ink-soft">
            Pricing
          </span>
          <h2 className="mt-5 text-balance text-[34px] font-extrabold tracking-tight text-ink sm:text-[44px]">
            Soft on the eyes. Soft on the wallet.
          </h2>
          <p className="mt-4 text-[16px] leading-relaxed text-ink-soft">
            Start free forever. Step up only when your work asks for it.
          </p>
        </FadeUp>

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {PLANS.map((plan, i) => (
            <FadeUp key={plan.name} delay={i * 0.08} className="h-full">
              <article
                className={cn(
                  "flex h-full flex-col rounded-[32px] p-8",
                  plan.featured ? "neu-inset" : "neu"
                )}
              >
                {plan.featured && (
                  <span className="neu-accent mb-5 inline-flex w-fit rounded-full px-3 py-1.5 text-[12px] font-bold text-white">
                    Most loved
                  </span>
                )}
                <h3 className="text-[20px] font-bold text-ink">{plan.name}</h3>
                <p className="mt-1 text-[14px] text-ink-soft">{plan.blurb}</p>

                <div className="mt-6 flex items-end gap-1">
                  <span className="text-[44px] font-extrabold leading-none tracking-tight text-ink">
                    {plan.price}
                  </span>
                  <span className="mb-1.5 text-[14px] font-medium text-ink-faint">
                    {plan.cadence}
                  </span>
                </div>

                <ul className="mt-7 flex-1 space-y-3.5">
                  {plan.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-3 text-[15px] text-ink-soft"
                    >
                      <span className="neu-coin flex size-6 shrink-0 items-center justify-center rounded-full">
                        <Check className="size-3.5 text-accent" />
                      </span>
                      {feat}
                    </li>
                  ))}
                </ul>

                <Button
                  variant={plan.featured ? "default" : "soft"}
                  className="mt-8 w-full"
                  onClick={go}
                >
                  {plan.cta}
                </Button>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
