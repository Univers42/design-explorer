import { FEATURES } from "@/data"
import { SectionHead } from "./SectionHead"
import { cn } from "@/lib/utils"

const dropMap: Record<string, string> = {
  coin: "drop-coin",
  magenta: "drop-magenta",
  cyan: "drop-cyan",
  slime: "drop-slime",
  red: "drop-red",
  blue: "drop-cyan",
}
const iconBg: Record<string, string> = {
  coin: "bg-coin text-ink",
  magenta: "bg-magenta text-ink",
  cyan: "bg-cyan text-ink",
  slime: "bg-slime text-ink",
  red: "bg-arcade-red text-paper",
  blue: "bg-arcade-blue text-paper",
}

export function Features() {
  return (
    <section id="projects" className="relative border-b-4 border-ink bg-void-2 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <SectionHead
          kicker="Select your quest"
          title="What we build"
          blurb="Four power-ups for founders. Pick your loadout and let's ship."
        />

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => {
            const Icon = f.icon
            return (
              <article
                key={f.title}
                className={cn(
                  "pixel-press border-4 border-ink bg-night p-6",
                  dropMap[f.tone]
                )}
              >
                <span
                  className={cn(
                    "grid size-14 place-items-center border-4 border-ink",
                    iconBg[f.tone]
                  )}
                >
                  <Icon className="size-7" />
                </span>
                <h3 className="mt-5 font-pixel text-[12px] uppercase leading-snug text-paper">
                  {f.title}
                </h3>
                <p className="mt-3 font-terminal text-xl leading-snug text-mist">
                  {f.body}
                </p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
