import { STATS, TEAM } from "@/data"
import { cn } from "@/lib/utils"

const toneBg: Record<string, string> = {
  coin: "bg-coin text-ink",
  cyan: "bg-cyan text-ink",
  magenta: "bg-magenta text-ink",
  slime: "bg-slime text-ink",
}

export function Stats() {
  return (
    <section id="story" className="relative border-b-4 border-ink bg-void-2 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        {/* high score table */}
        <div className="border-4 border-ink bg-void pixel-shadow-lg">
          <div className="border-b-4 border-ink bg-arcade-red px-5 py-3 text-center">
            <span className="font-pixel text-[11px] text-paper">★ HIGH SCORES ★</span>
          </div>
          <div className="grid grid-cols-2 divide-ink md:grid-cols-4">
            {STATS.map((s, i) => (
              <div
                key={s.label}
                className={cn(
                  "p-6 text-center md:p-8",
                  i < 2 && "border-b-4 border-ink md:border-b-0",
                  i % 2 === 0 && "border-r-4 border-ink",
                  i === 2 && "md:border-r-4 md:border-ink"
                )}
              >
                <div className="font-pixel text-2xl text-coin md:text-3xl">{s.value}</div>
                <div className="mt-3 font-terminal text-xl text-mist">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* team — character select */}
        <div id="team" className="mt-16">
          <div className="mb-8 text-center">
            <span className="inline-block border-4 border-ink bg-cyan px-3 py-1.5 font-pixel text-[9px] uppercase text-ink pixel-shadow-sm">
              Character select
            </span>
            <h2 className="mt-5 font-pixel text-xl uppercase text-paper text-pixel-shadow md:text-2xl">
              The team
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {TEAM.map((m) => (
              <article
                key={m.name}
                className="pixel-press flex flex-col items-center border-4 border-ink bg-night p-5 pixel-shadow-sm"
              >
                <div className={cn("grid size-16 place-items-center border-4 border-ink font-pixel text-base", toneBg[m.tone])}>
                  {m.name[0]}
                </div>
                <h3 className="mt-4 font-pixel text-[11px] text-paper">{m.name}</h3>
                <p className="mt-2 font-terminal text-lg text-mist">{m.role}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
