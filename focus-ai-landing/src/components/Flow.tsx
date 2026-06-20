import { useRef } from "react"
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react"
import { Reveal } from "./Reveal"
import { Parallax } from "./Parallax"
import { VideoBg } from "./VideoBg"
import { STEPS } from "@/data"

export function Flow() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  // line draws in as the section scrolls — scroll-linked motion
  const lineScale = useTransform(scrollYProgress, [0.1, 0.7], [0, 1])

  return (
    <section id="flow" className="relative overflow-hidden py-28">
      <Parallax speed={0.6} className="pointer-events-none absolute inset-0 -z-10">
        <div className="fx-aurora fx-aurora-3 left-1/2" />
      </Parallax>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* left — choreographed steps */}
          <div ref={ref}>
            <Reveal>
              <span className="text-sm font-semibold uppercase tracking-[0.2em] text-magenta">
                The flow loop
              </span>
              <h2 className="mt-4 text-4xl font-extrabold sm:text-5xl">
                Three beats to <span className="text-kinetic">effortless focus</span>.
              </h2>
            </Reveal>

            <div className="relative mt-10 pl-10">
              {/* animated progress spine */}
              <div className="absolute left-[14px] top-2 h-[calc(100%-1rem)] w-px bg-border">
                <motion.div
                  style={reduce ? { scaleY: 1 } : { scaleY: lineScale }}
                  className="absolute inset-0 origin-top bg-gradient-to-b from-cyan via-volt to-magenta"
                />
              </div>

              <div className="space-y-9">
                {STEPS.map((s, i) => (
                  <Reveal key={s.n} delay={i * 0.12} dir="left" className="relative">
                    <span className="absolute -left-10 top-0 grid size-7 place-items-center rounded-full bg-surface-2 text-[11px] font-bold ring-4 ring-background">
                      {s.n}
                    </span>
                    <h3 className="text-xl font-bold">{s.title}</h3>
                    <p className="mt-1.5 max-w-md text-sm leading-relaxed text-muted">{s.body}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>

          {/* right — feature video card with parallax */}
          <Reveal dir="right" delay={0.1}>
            <Parallax speed={0.3}>
              <div className="card-tilt relative aspect-[4/5] overflow-hidden rounded-3xl glass">
                <VideoBg src="/feature.mp4" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <span className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs text-cyan">
                    <span className="size-1.5 rounded-full bg-cyan animate-pulse-ring" />
                    Live capture
                  </span>
                  <h3 className="mt-3 text-2xl font-bold">Watch your day choreograph itself</h3>
                  <p className="mt-2 text-sm text-muted">
                    Priorities shift, the timeline reflows, and the next deep-work block
                    animates into focus — all without a single decision from you.
                  </p>
                </div>
              </div>
            </Parallax>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
