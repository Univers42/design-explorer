import { Check } from "lucide-react"
import { PLANS } from "@/data"
import { SectionHead } from "./SectionHead"
import { PixelButton } from "./PixelButton"
import { cn } from "@/lib/utils"

const headTone: Record<string, string> = {
  coin: "bg-coin text-ink",
  magenta: "bg-magenta text-ink",
  cyan: "bg-cyan text-ink",
  slime: "bg-slime text-ink",
  red: "bg-arcade-red text-paper",
  blue: "bg-arcade-blue text-paper",
}
const ctaTone: Record<string, "coin" | "magenta" | "blue"> = {
  coin: "coin",
  magenta: "magenta",
  cyan: "blue",
}

export function Pricing() {
  return (
    <section id="pricing" className="relative border-b-4 border-ink bg-void py-20 dither md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <SectionHead
          kicker="Insert coin"
          title="Pick your plan"
          blurb="No hidden fees, no game-over screens. Choose a tier and let's play."
        />

        <div className="mt-14 grid items-start gap-8 md:grid-cols-3">
          {PLANS.map((p) => (
            <article
              key={p.name}
              className={cn(
                "relative flex flex-col border-4 border-ink bg-night",
                p.popular ? "pixel-shadow-lg md:-mt-4 md:mb-4" : "pixel-shadow"
              )}
            >
              {p.popular && (
                <span className="anim-bob absolute -top-4 left-1/2 -translate-x-1/2 border-4 border-ink bg-coin px-3 py-1 font-pixel text-[8px] text-ink">
                  ★ BEST VALUE
                </span>
              )}

              <div className={cn("border-b-4 border-ink px-6 py-4", headTone[p.tone])}>
                <span className="font-pixel text-[12px] uppercase">{p.name}</span>
              </div>

              <div className="px-6 pt-6">
                <div className="flex items-end gap-2">
                  <span className="font-pixel text-2xl text-paper">{p.price}</span>
                  <span className="mb-1 font-terminal text-xl text-mist">{p.unit}</span>
                </div>
              </div>

              <ul className="flex flex-1 flex-col gap-3 px-6 py-6">
                {p.perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-2 font-terminal text-xl text-paper">
                    <span className="mt-1 grid size-5 shrink-0 place-items-center border-2 border-ink bg-slime text-ink">
                      <Check className="size-3" strokeWidth={4} />
                    </span>
                    {perk}
                  </li>
                ))}
              </ul>

              <div className="px-6 pb-6">
                <PixelButton
                  tone={p.popular ? "red" : ctaTone[p.tone]}
                  asChildHref="#contact"
                  className="w-full"
                >
                  {p.cta}
                </PixelButton>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
