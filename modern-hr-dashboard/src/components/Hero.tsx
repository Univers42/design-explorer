import { motion, useReducedMotion } from "motion/react"
import { ArrowRight, Play, Users, TrendingUp, Sparkles } from "lucide-react"
import { Squish } from "./Squish"
import { DashboardCard } from "./DashboardCard"

const seg = [
  { label: "Screenings", flex: 15, fill: "#303030", text: "#fff" },
  { label: "Interviews", flex: 15, fill: "#898989", text: "#fff" },
  { label: "Onboarding", flex: 60, fill: "#FFD85F", text: "#303030" },
  { label: "Closed", flex: 10, fill: "#fff", text: "#303030" },
]

export function Hero() {
  const reduce = useReducedMotion()
  return (
    <section id="top" className="relative overflow-hidden pt-32 sm:pt-36 pb-20">
      {/* putty + yellow glow background (from spec, restyled tactile) */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-putty" />
        <motion.div
          aria-hidden
          className="absolute -right-24 top-10 h-[34rem] w-[34rem] bg-jelly/70 blur-[120px] animate-blob"
        />
        <motion.div
          aria-hidden
          className="absolute -left-32 bottom-0 h-[28rem] w-[28rem] bg-jelly-pink/30 blur-[130px] animate-blob"
          style={{ animationDelay: "-3s" }}
        />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-jelly/30 blur-[140px]" />
      </div>

      <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_1fr]">
        {/* copy column */}
        <div>
          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 16 }}
            className="inline-flex items-center gap-2 clay rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider text-ink-soft"
          >
            <Sparkles className="h-3.5 w-3.5 text-jelly-deep" />
            HR that you can actually feel
          </motion.span>

          <h1 className="mt-6 text-balance text-5xl sm:text-6xl lg:text-7xl font-black leading-[0.95] tracking-tight text-ink">
            Good morning,{" "}
            <span className="relative inline-block">
              <motion.span
                className="relative z-10"
                whileHover={reduce ? undefined : { rotate: [-2, 2, -1, 0], scale: 1.04 }}
                transition={{ type: "spring", stiffness: 260, damping: 8 }}
                style={{ display: "inline-block" }}
              >
                Kasven
              </motion.span>
              <span className="absolute -inset-x-3 bottom-1 -z-0 h-5 rounded-full bg-jelly/70 blur-[2px]" />
            </span>
            .
          </h1>

          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">
            Talvex is the deformable HR command center. Every card squishes, every
            switch springs, every approval bounces — so your team{" "}
            <em className="font-bold not-italic text-ink">trusts the tap</em>.
          </p>

          {/* tactile CTA row */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Squish
              as="a"
              href="#demo"
              className="jelly gloss group inline-flex items-center gap-2 rounded-full px-7 py-4 text-base font-extrabold text-ink"
            >
              Book a live demo
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Squish>
            <Squish
              as="a"
              href="#showcase"
              className="clay squish-deep inline-flex items-center gap-2 rounded-full px-6 py-4 text-base font-bold text-ink-soft"
            >
              <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-jelly">
                <Play className="h-3.5 w-3.5 translate-x-px fill-current" />
              </span>
              Watch it squish
            </Squish>
          </div>

          {/* segment / pipeline bar (from spec) */}
          <div className="mt-10 max-w-lg">
            <div className="mb-2 flex items-center justify-between text-xs font-bold text-mist">
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5" /> Hiring pipeline
              </span>
              <span className="inline-flex items-center gap-1 text-ink">
                <TrendingUp className="h-3.5 w-3.5 text-jelly-deep" /> +18% this week
              </span>
            </div>
            <div className="flex h-12 gap-1.5 clay-inset rounded-full p-1.5">
              {seg.map((s) => (
                <motion.div
                  key={s.label}
                  className="grid place-items-center overflow-hidden rounded-full text-[11px] font-bold"
                  style={{ flex: s.flex, background: s.fill, color: s.text }}
                  whileHover={reduce ? undefined : { scaleY: 1.18 }}
                  transition={{ type: "spring", stiffness: 320, damping: 14 }}
                >
                  <span className="truncate px-1">{s.label}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* tactile dashboard preview */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 40, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 120, damping: 16, delay: 0.1 }}
          className="lg:justify-self-end w-full"
        >
          <DashboardCard />
        </motion.div>
      </div>
    </section>
  )
}
