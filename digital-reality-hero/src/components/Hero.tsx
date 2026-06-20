import { motion } from "motion/react"
import { ArrowRight, Play, Sparkles } from "lucide-react"
import { SoftVideoCard } from "./SoftVideoCard"
import { STATS } from "@/data"

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-4 pb-20 pt-32 sm:pt-36">
      {/* breathing soft orbs in the background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-24 -z-10 size-80 rounded-full opacity-60 blur-3xl animate-orb"
        style={{ background: "radial-gradient(circle,#9b7cff,transparent 70%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 -z-10 size-96 rounded-full opacity-50 blur-3xl animate-orb"
        style={{ background: "radial-gradient(circle,#f368a6,transparent 70%)", animationDelay: "-6s" }}
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        {/* copy column */}
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            className="soft-chip mx-auto inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-ink-soft lg:mx-0"
          >
            <Sparkles className="size-4" style={{ color: "#5b7cfa" }} />
            Soft UI, evolved · digital reality studio
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.05 }}
            className="mt-6 font-display text-5xl font-black leading-[1.03] tracking-tight text-ink sm:text-6xl lg:text-[4.4rem]"
            style={{ fontWeight: 900 }}
          >
            Create your <span className="text-grad">digital reality</span>.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.12 }}
            className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-ink-soft lg:mx-0"
          >
            From nothing to everything — let's bring your vision to life. Sculpt
            soft, tactile worlds that feel calm to use and effortless to ship.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.18 }}
            className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:items-start lg:justify-start"
          >
            <a href="#contact" className="btn-soft btn-primary w-full px-7 py-3.5 text-base sm:w-auto">
              Send a message
              <ArrowRight className="size-4" />
            </a>
            <a href="#showcase" className="btn-soft btn-ghost w-full px-7 py-3.5 text-base sm:w-auto">
              <Play className="size-4" style={{ color: "#5b7cfa" }} />
              See it move
            </a>
          </motion.div>

          {/* soft stat row */}
          <motion.dl
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.26 }}
            className="mx-auto mt-12 grid max-w-md grid-cols-4 gap-3 lg:mx-0"
          >
            {STATS.map((s) => (
              <div key={s.label} className="soft-sunken px-2 py-3 text-center">
                <dt className="font-display text-xl font-extrabold text-ink">{s.value}</dt>
                <dd className="mt-1 text-[11px] leading-tight text-ink-muted">{s.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* the showpiece soft video card */}
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease, delay: 0.1 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="animate-float">
            <SoftVideoCard />
          </div>
          {/* soft caption beneath, like a real product card */}
          <div className="mt-5 flex items-center justify-between rounded-2xl soft-raised px-4 py-3">
            <div>
              <p className="font-display text-sm font-extrabold text-ink">your.name</p>
              <p className="text-xs text-ink-muted">crafted in Nimbus</p>
            </div>
            <span className="btn-soft btn-ghost size-10">
              <ArrowRight className="size-4" style={{ color: "#5b7cfa" }} />
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
