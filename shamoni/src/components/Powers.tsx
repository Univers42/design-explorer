import { motion } from "motion/react"
import { POWERS } from "@/data"

const COLOR: Record<string, string> = {
  magenta: "text-magenta",
  cyan: "text-cyan",
  lime: "text-lime",
  gold: "text-gold",
  violet: "text-violet",
}
const BG: Record<string, string> = {
  magenta: "bg-magenta",
  cyan: "bg-cyan",
  lime: "bg-lime",
  gold: "bg-gold",
  violet: "bg-violet",
}

export function Powers() {
  return (
    <section id="powers" className="border-b-4 border-ink py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 text-center">
          <span className="font-pixel text-[10px] uppercase text-lime">
            ▣ Select your power-up
          </span>
          <h2 className="mt-5 font-pixel text-2xl text-paper pix-text-shadow sm:text-3xl">
            STUDIO <span className="text-magenta">POWERS</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl font-terminal text-2xl text-[#c9bdf0]">
            Six abilities to equip your project. Stack them, level them up, ship.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {POWERS.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.35, delay: (i % 3) * 0.08 }}
              className="group border-4 border-ink bg-night p-6 pix-shadow transition-none hover:-translate-y-1 hover:bg-dusk"
            >
              <div className="mb-5 flex items-center justify-between">
                <span
                  className={
                    "flex size-12 items-center justify-center border-4 border-ink font-pixel text-base text-ink " +
                    BG[p.color]
                  }
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={
                    "border-4 border-ink bg-void px-2 py-1 font-pixel text-[8px] uppercase " +
                    COLOR[p.color]
                  }
                >
                  {p.tag}
                </span>
              </div>
              <h3 className={"font-pixel text-sm uppercase " + COLOR[p.color]}>
                {p.title}
              </h3>
              <p className="mt-4 font-terminal text-xl leading-snug text-[#c9bdf0]">
                {p.desc}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
