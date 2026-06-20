import { motion } from "motion/react"
import { METRICS, TRACTION, LOGOS } from "@/data"
import { Eyebrow } from "./Shapes"
import { cn } from "@/lib/utils"

const BG: Record<string, string> = {
  red: "bg-red text-cream",
  blue: "bg-blue text-cream",
  yellow: "bg-yellow text-ink",
  ink: "bg-ink text-cream",
}
const BAR: Record<string, string> = {
  red: "bg-red",
  blue: "bg-blue",
  yellow: "bg-yellow",
  ink: "bg-ink",
}

export function Traction() {
  const max = Math.max(...TRACTION.map((t) => t.arr))

  return (
    <section id="traction" className="border-b-2 border-ink py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col gap-5">
          <Eyebrow color="blue">Traction</Eyebrow>
          <h2 className="max-w-4xl font-display text-[clamp(2.2rem,6vw,4.5rem)] font-black uppercase leading-[0.9]">
            Growth you can{" "}
            <span className="bg-blue px-2 text-cream">measure</span>
          </h2>
        </div>

        {/* Metric blocks */}
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {METRICS.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              className={cn(
                "border-2 border-ink p-5 shadow-hard",
                BG[m.color]
              )}
            >
              <div className="font-display text-[clamp(2.4rem,6vw,3.5rem)] font-black leading-none">
                {m.value}
              </div>
              <div className="mt-3 font-mono text-[11px] font-bold uppercase tracking-widest">
                {m.label}
              </div>
              <div className="mt-1 font-body text-xs opacity-80">{m.sub}</div>
            </motion.div>
          ))}
        </div>

        {/* ARR bar chart — built from divs, Bauhaus block style */}
        <div className="mt-10 border-2 border-ink bg-cream shadow-hard">
          <div className="flex items-center justify-between border-b-2 border-ink stripes-yellow px-5 py-3">
            <span className="bg-bg px-2 font-mono text-xs font-bold uppercase tracking-widest">
              ARR by Quarter · $100K = full bar
            </span>
            <span className="bg-bg px-2 font-mono text-xs font-bold uppercase tracking-widest">
              ▲ 218% YoY
            </span>
          </div>
          <div className="flex items-end gap-3 p-6 sm:gap-6" style={{ height: 260 }}>
            {TRACTION.map((t, i) => {
              const colors = ["yellow", "blue", "red", "yellow", "red"] as const
              const c = colors[i % colors.length]
              return (
                <div key={i} className="flex flex-1 flex-col items-center justify-end gap-2">
                  <span className="font-display text-sm font-black">${t.arr}0K</span>
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: `${(t.arr / max) * 100}%` }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.7, delay: i * 0.1, ease: "easeOut" }}
                    className={cn("w-full border-2 border-ink", BAR[c])}
                    style={{ minHeight: 10 }}
                  />
                  <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-ink/70">
                    {t.quarter}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Customer logos marquee */}
        <div className="mt-10 overflow-hidden border-2 border-ink bg-ink">
          <div className="flex">
            <div className="anim-marquee flex shrink-0 items-center whitespace-nowrap py-4">
              {Array.from({ length: 2 }).map((_, r) =>
                LOGOS.map((l) => (
                  <span
                    key={r + l}
                    className="flex items-center gap-5 px-5 font-display text-xl font-black uppercase tracking-tight text-cream"
                  >
                    {l}
                    <span className="h-2.5 w-2.5 rounded-full bg-yellow" />
                  </span>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
