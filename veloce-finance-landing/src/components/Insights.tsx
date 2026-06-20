import { useState } from "react"
import { motion } from "motion/react"
import { Reveal } from "./Reveal"
import { CountUp } from "./CountUp"

const STATS = [
  { value: 0.4, suffix: "s", label: "avg. settle time", decimals: 1 },
  { value: 18, prefix: "$", suffix: "B+", label: "moved this year" },
  { value: 220, suffix: "+", label: "countries reachable" },
  { value: 99.99, suffix: "%", label: "uptime", decimals: 2 },
]

export function Insights() {
  const [autosave, setAutosave] = useState(true)
  const [round, setRound] = useState(false)

  return (
    <section className="bg-[#00041f] px-6 py-24 text-white md:px-12">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <Reveal>
              <h2 className="font-manrope text-3xl font-semibold tracking-[-0.02em] md:text-5xl">
                Watch your money{" "}
                <span className="brand-grad">react in real time.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="mt-5 max-w-md font-inter text-lg text-white/70">
                Every metric animates the moment it changes — so the numbers feel
                alive, not static.
              </p>
            </Reveal>

            <div className="mt-10 grid grid-cols-2 gap-y-9">
              {STATS.map((s, i) => (
                <Reveal key={s.label} delay={0.05 * i}>
                  <div>
                    <div className="font-manrope text-4xl font-bold md:text-5xl">
                      <CountUp
                        to={s.value}
                        prefix={s.prefix}
                        suffix={s.suffix}
                        decimals={s.decimals}
                      />
                    </div>
                    <p className="mt-1 font-inter text-sm text-white/55">
                      {s.label}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* interactive settings card with spring toggles */}
          <Reveal delay={0.1}>
            <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-7 backdrop-blur-md">
              <p className="font-inter text-xs tracking-[0.18em] text-white/45 uppercase">
                Try the controls
              </p>
              <div className="mt-5 divide-y divide-white/8">
                <ToggleRow
                  label="Round-up savings"
                  desc="Stash spare change on every spend"
                  on={round}
                  onToggle={() => setRound((v) => !v)}
                />
                <ToggleRow
                  label="Auto-settle"
                  desc="Clear pending balances overnight"
                  on={autosave}
                  onToggle={() => setAutosave((v) => !v)}
                />
              </div>

              <motion.div
                key={`${round}-${autosave}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.18 }}
                className="mt-6 flex items-center gap-2 rounded-2xl bg-[#22c55e]/12 px-4 py-3"
              >
                <span className="live-dot inline-block h-2.5 w-2.5 rounded-full bg-[#22c55e]" />
                <span className="font-inter text-sm text-white/80">
                  {round && autosave
                    ? "Saving + auto-settle active"
                    : round
                      ? "Round-up savings active"
                      : autosave
                        ? "Auto-settle active"
                        : "All manual — you're in control"}
                </span>
              </motion.div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function ToggleRow({
  label,
  desc,
  on,
  onToggle,
}: {
  label: string
  desc: string
  on: boolean
  onToggle: () => void
}) {
  return (
    <div className="flex items-center justify-between py-4">
      <div>
        <p className="font-manrope text-base font-semibold">{label}</p>
        <p className="font-inter text-sm text-white/50">{desc}</p>
      </div>
      <button
        role="switch"
        aria-checked={on}
        aria-label={label}
        onClick={() => {
          if ("vibrate" in navigator) navigator.vibrate?.(8)
          onToggle()
        }}
        className="tactile relative h-8 w-14 shrink-0 rounded-full transition-colors duration-150"
        style={{ background: on ? "#22c55e" : "rgba(255,255,255,0.18)" }}
      >
        <span
          className="knob absolute top-1 h-6 w-6 rounded-full bg-white shadow"
          style={{ transform: on ? "translateX(26px)" : "translateX(4px)" }}
        />
      </button>
    </div>
  )
}
