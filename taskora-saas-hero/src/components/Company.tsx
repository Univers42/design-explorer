import { useRef } from "react"
import { motion, useInView } from "motion/react"

const STATS = [
  { v: "30,000+", k: "Teams onboarded" },
  { v: "99.99%", k: "Platform uptime" },
  { v: "4.2M", k: "Tasks shipped weekly" },
  { v: "62%", k: "Less time in meetings" },
]

export function Company() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section id="company" className="ink-panel py-20 sm:py-28" ref={ref}>
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <span className="label text-accent">03 — The Company</span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-swiss sm:text-4xl md:text-5xl">
              We design tools the way the Swiss designed posters — with grid,
              restraint, and intent.
            </h2>
          </div>
          <div className="md:col-span-5">
            <p className="text-white/60">
              Taskora was founded on a simple belief: software should reduce
              cognitive load, not add to it. Every pixel earns its place. Every
              feature answers a real question. The result is a workspace your
              team actually wants to open.
            </p>
          </div>
        </div>

        {/* Stats — modular numeric grid */}
        <div className="mt-14 grid grid-cols-2 gap-px border border-white/15 bg-white/15 md:grid-cols-4">
          {STATS.map((s, i) => (
            <motion.div
              key={s.k}
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-ink p-6 sm:p-8"
            >
              <p className="text-3xl font-extrabold tracking-swiss text-white sm:text-4xl">
                {s.v}
              </p>
              <p className="label mt-2 text-white/45">{s.k}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
