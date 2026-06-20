import { Check } from "lucide-react"
import { Reveal } from "@/components/Reveal"
import { Button } from "@/components/ui/button"
import { tiers } from "@/data"
import { cn } from "@/lib/utils"

export function Pricing() {
  return (
    <section id="pricing" className="rule-t bg-sand px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="chip">Pricing</span>
          <h2 className="mt-4 max-w-2xl text-4xl sm:text-5xl">
            One flat fee. Pick your lane.
          </h2>
          <p className="mt-4 max-w-xl text-lg font-medium text-ink/70">
            No tiers of hidden charges. Just a flat percentage per trade and a
            plan that matches how hard you stack.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {tiers.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <div
                className={cn(
                  "flex h-full flex-col rounded-[4px] border-2 border-ink bg-paper flat-transition",
                  t.featured && "lg:-translate-y-3"
                )}
              >
                <div
                  className="rule-b flex items-center justify-between px-6 py-4"
                  style={{ background: t.accent, color: "var(--color-ink)" }}
                >
                  <span className="font-display text-xl font-bold tracking-tight">
                    {t.name}
                  </span>
                  {t.featured && (
                    <span className="chip border-ink bg-ink text-paper">
                      Popular
                    </span>
                  )}
                </div>

                <div className="px-6 py-6">
                  <p className="flex items-end gap-1">
                    <span className="font-display text-5xl font-bold tracking-tight">
                      {t.price}
                    </span>
                    <span className="mb-1 text-sm font-bold text-ink/55">
                      {t.per}
                    </span>
                  </p>
                  <p className="mt-2 text-sm font-semibold text-ink/70">
                    {t.tagline}
                  </p>

                  <ul className="mt-6 flex flex-col gap-3">
                    {t.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <span
                          className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-[3px] border-2 border-ink"
                          style={{ background: t.accent }}
                        >
                          <Check className="size-3" strokeWidth={3} />
                        </span>
                        <span className="text-[0.95rem] font-medium">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto p-4">
                  <Button asChild variant={t.variant} className="w-full">
                    <a href="#start">{t.cta}</a>
                  </Button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
