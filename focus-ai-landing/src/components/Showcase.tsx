import { useRef } from "react"
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react"
import { Reveal } from "./Reveal"
import { HlsVideoBg } from "./HlsVideoBg"
import { SHOWCASE } from "@/data"

const HLS_SRC = "https://stream.mux.com/9njY8qDfS02Uvbll018C8CK39p5EksK7mn02DDC1zYvppI.m3u8"

export function Showcase() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  // big-statement text travels across the pinned-feel video — parallax
  const x = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.15, 1, 1.1])

  return (
    <section id="showcase" className="relative py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* BIG STATEMENT — HLS video behind kinetic headline */}
        <div ref={ref} className="relative overflow-hidden rounded-3xl">
          <motion.div style={reduce ? undefined : { scale }} className="absolute inset-0">
            <HlsVideoBg src={HLS_SRC} />
          </motion.div>
          <div className="absolute inset-0 bg-background/55" />
          <div className="fx-grid absolute inset-0 opacity-50" />

          <div className="relative flex min-h-[60vh] flex-col items-center justify-center px-6 py-24 text-center">
            <Reveal dir="scale">
              <span className="inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-xs text-cyan">
                Generative, in real time
              </span>
            </Reveal>
            <motion.h2
              style={reduce ? undefined : { x }}
              className="mt-6 max-w-4xl text-balance text-4xl font-extrabold leading-[0.98] sm:text-6xl lg:text-7xl"
            >
              Focus isn't found. It's <span className="text-kinetic">choreographed.</span>
            </motion.h2>
            <Reveal delay={0.15}>
              <p className="mx-auto mt-6 max-w-xl text-muted">
                Watch attention come alive — peaks, dips and momentum rendered as motion,
                so you can finally see the shape of your own focus.
              </p>
            </Reveal>
          </div>
        </div>

        {/* showcase tiles */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {SHOWCASE.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08} dir="up">
              <div className="card-tilt group relative h-full overflow-hidden rounded-2xl glass p-6">
                <span className="text-xs font-semibold uppercase tracking-widest text-lime">{s.tag}</span>
                <h3 className="mt-3 text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
                <div className="mt-6 h-24 overflow-hidden rounded-xl bg-surface-2">
                  <div className="fx-sheen h-full w-full opacity-40 transition-opacity duration-500 group-hover:opacity-70" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
