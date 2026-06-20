import { Check } from "lucide-react"
import { TIERS } from "@/data"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function Pricing() {
  return (
    <section id="drops" className="border-b-[3px] border-ink bg-paper py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block border-[3px] border-ink bg-green px-3 py-1 font-display text-xs uppercase tracking-widest text-ink shadow-block-sm">
            The Club
          </span>
          <h2 className="mt-5 font-display text-[clamp(2.25rem,6vw,4rem)] uppercase leading-[0.92] tracking-tight text-ink">
            Join the <span className="bg-pink px-2">starting five</span>
          </h2>
          <p className="mt-4 font-sans text-lg font-medium text-ink/75">
            Lock in early drop access, free shipping, and member-only colorways.
            Cancel anytime — no buzzer-beater fine print.
          </p>
        </div>

        <div className="mt-12 grid gap-7 lg:grid-cols-3">
          {TIERS.map((t) => (
            <div
              key={t.name}
              className={cn(
                "relative flex flex-col border-[4px] border-ink bg-card p-7",
                "featured" in t && t.featured
                  ? "shadow-block-lg lg:-translate-y-3"
                  : "shadow-block"
              )}
            >
              {"featured" in t && t.featured && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 -rotate-2 border-[3px] border-ink bg-yellow px-3 py-1 font-display text-xs uppercase tracking-widest text-ink shadow-block-sm">
                  Most Picked
                </span>
              )}
              <div className={cn("inline-flex w-fit border-[3px] border-ink px-3 py-1 font-display text-sm uppercase tracking-wide text-ink shadow-block-sm", t.color)}>
                {t.name}
              </div>
              <div className="mt-6 flex items-end gap-1">
                <span className="font-display text-5xl text-ink">{t.price}</span>
                <span className="mb-1.5 font-sans text-sm font-bold uppercase text-muted-foreground">
                  {t.cadence}
                </span>
              </div>
              <p className="mt-2 font-sans font-semibold text-ink/70">{t.blurb}</p>

              <ul className="mt-6 flex-1 space-y-3">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 font-sans font-medium text-ink/85">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center border-2 border-ink bg-cyan">
                      <Check className="size-3.5" strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <Button
                variant={t.variant}
                className="mt-7 w-full"
                onClick={() =>
                  document.querySelector("#join")?.scrollIntoView({ behavior: "smooth" })
                }
              >
                {t.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
