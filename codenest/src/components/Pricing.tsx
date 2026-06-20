import { Check } from "lucide-react"
import { PLANS } from "@/data"
import { Button } from "@/components/ui/button"
import { FadeUp } from "@/components/FadeUp"
import { cn } from "@/lib/utils"

export function Pricing() {
  const go = () =>
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="pricing" className="px-3 py-20 sm:px-5 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <FadeUp>
          <div className="text-center">
            <span className="nb-tag nb-rot-1">Pricing</span>
            <h2 className="mt-5 font-display text-4xl font-black uppercase tracking-tight sm:text-5xl">
              Plans that pay
              <br className="sm:hidden" /> for themselves.
            </h2>
            <p className="mx-auto mt-4 max-w-md font-grotesk text-ink/75">
              Start free. Upgrade when you're ready to get hired. Cancel in one
              click.
            </p>
          </div>
        </FadeUp>

        <div className="mt-12 grid items-start gap-6 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <FadeUp key={p.name} delay={i * 0.08}>
              <div
                className={cn(
                  "nb-card relative h-full p-6",
                  p.featured
                    ? "bg-yellow shadow-[10px_10px_0_0_var(--color-ink)] lg:-translate-y-3"
                    : "bg-paper"
                )}
              >
                {p.featured && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 border-[3px] border-ink bg-pink px-3 py-1 font-mono text-xs font-bold uppercase tracking-widest shadow-[4px_4px_0_0_var(--color-ink)]">
                    Most popular
                  </span>
                )}

                <div
                  className={cn(
                    "inline-flex border-[3px] border-ink px-3 py-1 font-display text-sm font-black uppercase",
                    p.color
                  )}
                >
                  {p.name}
                </div>

                <div className="mt-5 flex items-end gap-1">
                  <span className="font-display text-5xl font-black tracking-tight">
                    {p.price}
                  </span>
                  <span className="mb-1 font-mono text-sm font-bold text-ink/60">
                    {p.cadence}
                  </span>
                </div>

                <p className="mt-2 font-grotesk text-sm text-ink/75">
                  {p.tagline}
                </p>

                <Button
                  variant={p.featured ? "ink" : "outline"}
                  className="mt-6 w-full"
                  onClick={go}
                >
                  {p.cta}
                </Button>

                <ul className="mt-6 space-y-3 border-t-[3px] border-ink pt-5">
                  {p.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 font-grotesk text-sm"
                    >
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center border-2 border-ink bg-lime">
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
