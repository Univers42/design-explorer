import { motion } from "motion/react"
import { Reveal } from "./Reveal"

const metrics = [
  { value: "99.99%", label: "uptime sla" },
  { value: "<40ms", label: "auth latency" },
  { value: "62", label: "regions" },
  { value: "0", label: "breaches, ever" },
]

const spring = { type: "spring" as const, stiffness: 240, damping: 16 }

export function Showcase() {
  return (
    <section id="solutions" className="relative px-5 py-28 md:px-10">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="clay gloss relative overflow-hidden rounded-[2.5rem] p-8 md:p-14">
            {/* soft squishy blobs */}
            <div className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 rounded-full bg-[#87ceeb]/20 blur-3xl animate-float" />
            <div className="pointer-events-none absolute -bottom-20 left-10 h-72 w-72 rounded-full bg-[#ff9ecd]/20 blur-3xl animate-float [animation-delay:-7s]" />

            <div className="relative grid items-center gap-12 lg:grid-cols-2">
              <div>
                <span className="jelly inline-block rounded-full px-4 py-1.5 text-xs text-white/70">
                  the proof
                </span>
                <h2 className="hero-title mt-5 text-4xl font-medium text-white md:text-5xl">
                  a vault that bends to you, never breaks
                </h2>
                <p className="mt-4 max-w-md text-white/60">
                  press anything and it answers. securify pairs hardened crypto
                  with an interface that feels alive in your hands.
                </p>

                <div className="mt-8 grid grid-cols-2 gap-4">
                  {metrics.map((m, i) => (
                    <motion.div
                      key={m.label}
                      whileHover={{ y: -4, scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      transition={spring}
                      className="jelly tactile squish cursor-pointer rounded-2xl p-4"
                    >
                      <div className="text-2xl font-medium text-white md:text-3xl">
                        {m.value}
                      </div>
                      <div className="mt-1 text-xs text-white/60">
                        {m.label}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* tactile "security toggle" mock */}
              <div className="flex justify-center">
                <motion.div
                  whileHover={{ rotate: -2, scale: 1.02 }}
                  transition={spring}
                  className="clay clay-press w-full max-w-sm rounded-[2rem] p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-white/70">
                      perimeter shield
                    </span>
                    <ToggleSwitch />
                  </div>
                  <div className="mt-6 space-y-3">
                    {[
                      ["encryption", "active"],
                      ["mfa enforced", "active"],
                      ["intrusion scan", "live"],
                    ].map(([k, v]) => (
                      <div
                        key={k}
                        className="jelly flex items-center justify-between rounded-xl px-4 py-3 text-sm"
                      >
                        <span className="text-white/70">{k}</span>
                        <span className="flex items-center gap-2 text-[#8ef0c8]">
                          <span className="h-2 w-2 animate-pulse rounded-full bg-[#8ef0c8]" />
                          {v}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function ToggleSwitch() {
  return (
    <motion.button
      aria-label="shield enabled"
      whileTap={{ scale: 0.92 }}
      transition={{ type: "spring", stiffness: 320, damping: 18 }}
      className="chrome gloss tactile relative h-8 w-14 rounded-full"
    >
      <motion.span
        layout
        className="absolute right-1 top-1 h-6 w-6 rounded-full bg-[#0a0a0a] shadow-[0_2px_6px_rgba(0,0,0,0.5)]"
      />
    </motion.button>
  )
}
