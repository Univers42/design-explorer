import { useState } from "react"
import { motion } from "motion/react"
import { GALLERY } from "@/data"
import { PixelSprite, type SpriteName } from "./PixelSprite"

const COLOR: Record<string, string> = {
  magenta: "text-magenta",
  cyan: "text-cyan",
  lime: "text-lime",
  gold: "text-gold",
  violet: "text-violet",
}

// rotate the handful of sprites we have across gallery cards
const SPRITE_CYCLE: SpriteName[] = ["ghost", "hero", "mushroom", "coin", "star", "heart"]

const FILTERS = ["ALL", "BOSS", "HERO", "ENEMY", "ITEM", "TILE"] as const

export function Gallery() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("ALL")
  const shown = GALLERY.filter((g) => filter === "ALL" || g.tag === filter)

  return (
    <section id="gallery" className="border-b-4 border-ink bg-night py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <span className="font-pixel text-[10px] uppercase text-cyan">
            ▣ Sprite vault
          </span>
          <h2 className="mt-5 font-pixel text-2xl text-paper pix-text-shadow sm:text-3xl">
            THE <span className="text-cyan">GALLERY</span>
          </h2>
        </div>

        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={
                "pix-btn cursor-pointer border-4 border-ink px-4 py-2 font-pixel text-[9px] uppercase pix-shadow " +
                (filter === f
                  ? "bg-magenta text-ink"
                  : "bg-void text-[#c9bdf0] hover:bg-dusk hover:text-cyan")
              }
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {shown.map((g, i) => (
            <motion.div
              key={g.name}
              layout
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.25, delay: (i % 4) * 0.05 }}
              className="group flex flex-col items-center border-4 border-ink bg-void p-5 pix-shadow transition-none hover:-translate-y-1 hover:bg-dusk"
            >
              <div className="flex h-24 items-center justify-center group-hover:animate-[bob_0.9s_steps(4,end)_infinite]">
                <PixelSprite name={SPRITE_CYCLE[i % SPRITE_CYCLE.length]} size={6} title={g.name} />
              </div>
              <h3 className="mt-4 font-pixel text-[10px] uppercase text-paper">
                {g.name}
              </h3>
              <span
                className={
                  "mt-2 font-pixel text-[8px] uppercase " + COLOR[g.color]
                }
              >
                ◆ {g.tag}
              </span>
            </motion.div>
          ))}
        </div>

        {shown.length === 0 && (
          <p className="mt-12 text-center font-pixel text-[10px] uppercase text-[#9a8fc0]">
            No sprites in this slot <span className="blink">_</span>
          </p>
        )}
      </div>
    </section>
  )
}
