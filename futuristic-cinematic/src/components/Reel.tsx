import * as React from "react"
import { motion, useInView } from "motion/react"
import { Marquee } from "./Marquee"
import { Scramble, SplitReveal } from "./Kinetic"
import { STATS } from "@/data"

const SCENES = [
  { tag: "TITLE SEQUENCE", grad: "from-cyan/40 via-violet/30 to-transparent" },
  { tag: "PRODUCT REVEAL", grad: "from-magenta/40 via-violet/30 to-transparent" },
  { tag: "BRAND OPENER", grad: "from-amber/40 via-magenta/30 to-transparent" },
  { tag: "LOWER THIRDS", grad: "from-violet/40 via-cyan/30 to-transparent" },
]

export function Reel() {
  const ref = React.useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-20% 0px" })

  return (
    <section id="reel" className="relative overflow-hidden py-24 lg:py-32">
      <div className="absolute inset-0 grid-overlay opacity-30" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-[clamp(2rem,6vw,4.5rem)] leading-[0.95] font-bold tracking-tight text-kinetic uppercase">
            <SplitReveal as="span" text="THE REEL" stagger={0.07} />
          </h2>
          <p className="max-w-sm font-mono text-sm text-muted-foreground">
            A loop of openers cut in AXENTRA. Every word you see was placed and
            timed in the timeline.
          </p>
        </div>

        {/* scene cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SCENES.map((s, i) => (
            <motion.div
              key={s.tag}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ delay: i * 0.1, duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
              className="scanlines group relative aspect-[3/4] overflow-hidden rounded-xl border border-white/10 bg-card"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${s.grad} opacity-70 transition-opacity group-hover:opacity-100`}
              />
              <div className="absolute inset-0 grid place-items-center p-4">
                <span className="font-display text-center text-lg font-bold tracking-tight text-white uppercase mix-blend-difference">
                  <Scramble text={s.tag} start={inView} duration={1200} />
                </span>
              </div>
              <div className="absolute bottom-3 left-3 font-mono text-[10px] tracking-widest text-white/70 uppercase">
                {String(i + 1).padStart(2, "0")} / 04
              </div>
            </motion.div>
          ))}
        </div>

        {/* stats */}
        <div
          ref={ref}
          className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/5 md:grid-cols-4"
        >
          {STATS.map((s) => (
            <div key={s.label} className="bg-card p-7 text-center">
              <div className="font-display text-4xl font-bold tracking-tight text-foreground md:text-5xl">
                {inView ? <Scramble text={s.value} duration={900} /> : "—"}
                <span className="text-cyan">{s.suffix}</span>
              </div>
              <div className="mt-2 font-mono text-xs tracking-wide text-muted-foreground uppercase">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-16 border-y border-white/10 py-4">
        <Marquee
          items={["NO PROXIES", "60FPS SCRUB", "FRAME PERFECT", "GPU CLOUD", "SHIP FAST"]}
          reverse
        />
      </div>
    </section>
  )
}
