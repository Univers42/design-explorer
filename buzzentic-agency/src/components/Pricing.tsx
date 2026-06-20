import { Check } from "lucide-react"
import { PLANS } from "@/data"
import { Reveal } from "@/components/Reveal"
import { SectionHead } from "@/components/SectionHead"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

/* Flat pricing: solid color header blocks, hard ink borders, no shadow.
   Highlighted plan uses a flat ink frame instead of elevation. */
export function Pricing({ onPick }: { onPick: () => void }) {
  return (
    <section id="pricing" className="bg-cloud py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead
          kicker="Pricing"
          title="Plans that scale with your reach"
          sub="Flat, honest retainers. Cancel anytime after the ramp. No setup fees, no surprises."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <div
                className={cn(
                  "flex h-full flex-col rounded-[2px] border-2 border-ink bg-paper",
                  p.highlight && "lg:-mt-4 lg:mb-0 ring-4 ring-ink ring-offset-0"
                )}
              >
                {/* solid color header */}
                <div className={cn("relative px-6 py-6", p.accent, p.on)}>
                  {p.highlight && (
                    <span className="absolute right-4 top-4 rounded-[2px] bg-paper px-2 py-0.5 text-[11px] font-black uppercase tracking-wide text-ink">
                      Most loved
                    </span>
                  )}
                  <h3 className="text-2xl font-black tracking-tight">{p.name}</h3>
                  <div className="mt-3 flex items-end gap-1">
                    <span className="text-4xl font-black leading-none">{p.price}</span>
                    {p.cadence && <span className="pb-1 text-sm font-semibold opacity-90">{p.cadence}</span>}
                  </div>
                  <p className="mt-2 text-sm leading-snug opacity-90">{p.blurb}</p>
                </div>

                {/* features */}
                <ul className="flex flex-1 flex-col gap-3 px-6 py-6">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-[15px]">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-[2px] bg-mint text-paper">
                        <Check className="size-3.5" strokeWidth={3} />
                      </span>
                      <span className="text-ink/80">{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="px-6 pb-6">
                  <Button
                    variant={p.highlight ? "flame" : "ink"}
                    className="w-full"
                    onClick={onPick}
                  >
                    {p.cta}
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
