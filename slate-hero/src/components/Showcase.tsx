import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Reveal } from "./Reveal"
import { cn } from "@/lib/utils"

const TABS = [
  {
    id: "boards",
    label: "Motion Boards",
    blurb: "Cards drag with physics and snap into place. Status changes ripple across the board so the whole team feels progress.",
    accent: "from-violet-500/30 to-fuchsia-500/20",
  },
  {
    id: "timeline",
    label: "Living Timeline",
    blurb: "Scrub the timeline and watch dependencies re-flow in real time. Plans breathe instead of breaking.",
    accent: "from-cyan-500/30 to-sky-500/20",
  },
  {
    id: "pulse",
    label: "Team Pulse",
    blurb: "Animated dashboards turn raw activity into a heartbeat — see momentum build before standup.",
    accent: "from-pink-500/30 to-rose-500/20",
  },
]

export function Showcase() {
  const [active, setActive] = useState(TABS[0].id)
  const tab = TABS.find((t) => t.id === active)!

  return (
    <section id="products" className="relative overflow-hidden bg-[#080c16] py-24 sm:py-28">
      {/* drifting accent behind the panel */}
      <div className="aurora aurora-1 opacity-30" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs uppercase tracking-[0.25em] text-accent/80">Products</span>
          <h2 className="mt-4 text-3xl font-light tracking-tight text-white sm:text-4xl md:text-5xl">
            Watch the work <span className="text-motion-gradient">come alive</span>
          </h2>
        </Reveal>

        {/* Tabs */}
        <Reveal className="mt-12 flex flex-wrap justify-center gap-2" delay={80}>
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActive(t.id)}
              aria-pressed={active === t.id}
              className={cn(
                "relative cursor-pointer rounded-full px-5 py-2.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                active === t.id ? "text-white" : "text-white/55 hover:text-white/85"
              )}
            >
              {active === t.id && (
                <motion.span
                  layoutId="tab-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-white/10 ring-1 ring-white/15"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                />
              )}
              {t.label}
            </button>
          ))}
        </Reveal>

        {/* Panel */}
        <Reveal className="mt-10" delay={140}>
          <div className="glass-panel relative overflow-hidden rounded-3xl p-6 sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab.id}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 24 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <h3 className="text-2xl font-light text-white sm:text-3xl">{tab.label}</h3>
                  <p className="mt-4 max-w-md leading-relaxed text-white/60">{tab.blurb}</p>
                  <ul className="mt-6 space-y-3">
                    {["Physics-based drag & drop", "Real-time presence", "Reduced-motion safe"].map(
                      (li) => (
                        <li key={li} className="flex items-center gap-3 text-sm text-white/70">
                          <span className="size-1.5 rounded-full bg-accent" />
                          {li}
                        </li>
                      )
                    )}
                  </ul>
                </motion.div>
              </AnimatePresence>

              {/* Animated mock visual */}
              <div className="relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={tab.id}
                    initial={{ opacity: 0, scale: 0.96, rotateX: 8 }}
                    animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className={cn(
                      "float relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br p-5",
                      tab.accent
                    )}
                  >
                    {/* skeleton "app" content that animates */}
                    <div className="flex h-full flex-col gap-3">
                      {[0, 1, 2].map((col) => (
                        <div key={col} className="flex gap-3">
                          {[0, 1, 2].map((row) => (
                            <motion.div
                              key={row}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                delay: 0.1 + (col * 3 + row) * 0.05,
                                duration: 0.4,
                              }}
                              className="h-10 flex-1 rounded-lg bg-white/15 backdrop-blur-sm"
                            />
                          ))}
                        </div>
                      ))}
                      <div className="mt-auto h-2 w-2/3 rounded-full bg-white/25" />
                      <div className="h-2 w-1/2 rounded-full bg-white/15" />
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
