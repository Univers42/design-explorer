import { useRef } from "react"
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react"
import { Reveal } from "./Reveal"

const STEPS = [
  { year: "01", title: "Capture", body: "Drop an idea anywhere. It animates into your board with the right context already attached." },
  { year: "02", title: "Shape", body: "Drag it into a plan. Owners, dates and dependencies snap together with physics, not friction." },
  { year: "03", title: "Move", body: "Watch momentum build on a living timeline as the whole team pushes the work forward, together." },
  { year: "04", title: "Arrive", body: "Ship sooner than you planned — and feel every win the moment it lands." },
]

export function Story() {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  // parallax: background mark drifts as you scroll the section
  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [80, -80])

  return (
    <section id="story" ref={ref} className="relative overflow-hidden bg-[#070a12] py-24 sm:py-28">
      <motion.div
        style={{ y }}
        className="pointer-events-none absolute -right-10 top-1/2 select-none text-[28vw] font-light leading-none tracking-tighter text-white/[0.03]"
      >
        flow
      </motion.div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs uppercase tracking-[0.25em] text-accent/80">Our story</span>
          <h2 className="mt-4 text-3xl font-light tracking-tight text-white sm:text-4xl md:text-5xl">
            From spark to shipped, <span className="text-motion-gradient">in one motion</span>
          </h2>
        </Reveal>

        <div className="relative mt-16">
          {/* vertical line */}
          <div className="absolute left-[18px] top-0 hidden h-full w-px bg-gradient-to-b from-primary/60 via-white/10 to-transparent sm:block" />
          <div className="space-y-6">
            {STEPS.map((s, i) => (
              <Reveal key={s.year} delay={i * 90} as="div">
                <div className="group relative flex gap-5 sm:gap-8">
                  <div className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#0c1120] text-sm text-accent transition-transform duration-300 group-hover:scale-110">
                    {s.year}
                  </div>
                  <div className="glass-panel flex-1 rounded-2xl p-5 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-white/20 sm:p-6">
                    <h3 className="text-lg font-normal text-white">{s.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-white/55">{s.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
