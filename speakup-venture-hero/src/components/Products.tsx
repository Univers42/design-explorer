import { PRODUCTS } from "@/data"
import { SectionHead } from "./SectionHead"
import { cn } from "@/lib/utils"

const cardTone: Record<string, string> = {
  coin: "bg-coin text-ink",
  magenta: "bg-magenta text-ink",
  cyan: "bg-cyan text-ink",
  slime: "bg-slime text-ink",
  red: "bg-arcade-red text-paper",
  blue: "bg-arcade-blue text-paper",
}

export function Products() {
  return (
    <section id="products" className="relative border-b-4 border-ink bg-void py-20 tilegrid md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <SectionHead
          kicker="The cartridge shelf"
          title="Products we ship"
          blurb="Ventures we've built and run. Real revenue, rendered in 8-bit."
          align="left"
        />

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {PRODUCTS.map((p) => (
            <article
              key={p.name}
              className="pixel-press group flex flex-col border-4 border-ink bg-night pixel-shadow"
            >
              {/* cartridge label */}
              <div className={cn("flex items-center justify-between border-b-4 border-ink px-5 py-4", cardTone[p.tone])}>
                <span className="font-pixel text-[12px] uppercase">{p.name}</span>
                <span className="border-2 border-ink bg-ink/15 px-2 py-1 font-pixel text-[8px]">
                  {p.tag}
                </span>
              </div>

              {/* fake screenshot — pixel scene */}
              <div className="dither relative h-32 border-b-4 border-ink bg-void-2">
                <div className="absolute inset-0 grid place-items-center">
                  <div className={cn("h-8 w-8 border-4 border-ink anim-bob", cardTone[p.tone])} />
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="font-terminal text-xl leading-snug text-mist">{p.blurb}</p>
                <div className="mt-5 flex items-center justify-between border-t-4 border-ink pt-4">
                  <span className="font-pixel text-[9px] text-slime">▲ {p.stat}</span>
                  <a
                    href="#contact"
                    className="font-pixel text-[9px] text-coin transition-colors hover:text-paper"
                  >
                    PLAY ▶
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
