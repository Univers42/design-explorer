import { useState } from "react"
import { cn } from "@/lib/utils"

const BARS = [
  { day: "Mon", v: 48 },
  { day: "Tue", v: 72 },
  { day: "Wed", v: 61 },
  { day: "Thu", v: 88 },
  { day: "Fri", v: 95 },
  { day: "Sat", v: 34 },
  { day: "Sun", v: 22 },
]

const TABS = ["Velocity", "Focus hours", "Cycle time"] as const

export function Performance() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Velocity")

  return (
    <section id="performance" className="px-4 py-20 sm:px-6">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ff7ac2]">
            Performance
          </span>
          <h2 className="mt-3 text-balance font-serif-display text-4xl text-white sm:text-5xl">
            Watch your team flow, live
          </h2>
          <p className="mt-4 text-white/70">
            Translucent charts that float above the work — velocity, focus hours
            and cycle time, updating as your crew ships. No spreadsheets, no
            stand-up archaeology.
          </p>

          <ul className="mt-6 space-y-3">
            {[
              "Real-time velocity, no manual entry",
              "Focus-hour heatmaps per person",
              "Nexar AI flags slipping work early",
            ].map((t) => (
              <li key={t} className="flex items-center gap-3 text-sm text-white/85">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#36e0d2]/20 text-[#36e0d2]">
                  ✓
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* glass chart panel */}
        <div className="glass-strong rounded-[2rem] p-5 sm:p-7">
          <div className="flex flex-wrap items-center gap-1.5">
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                aria-pressed={tab === t}
                className={cn(
                  "cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-all",
                  tab === t
                    ? "bg-white text-[#0b1020] shadow"
                    : "bg-white/10 text-white/70 hover:bg-white/20"
                )}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="mt-7 flex h-52 items-end justify-between gap-2 sm:gap-3">
            {BARS.map((b, i) => {
              const h =
                tab === "Velocity" ? b.v : tab === "Focus hours" ? (b.v + 12) % 100 : (100 - b.v + 18) % 100
              return (
                <div key={b.day} className="flex flex-1 flex-col items-center gap-2">
                  <div className="flex h-full w-full items-end justify-center">
                    <div
                      className="w-full max-w-9 rounded-t-lg transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                      style={{
                        height: `${Math.max(8, h)}%`,
                        background:
                          "linear-gradient(180deg, rgba(255,255,255,0.5), rgba(124,124,255,0.85))",
                        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.6)",
                        transitionDelay: `${i * 40}ms`,
                      }}
                    />
                  </div>
                  <span className="text-[10px] text-white/55">{b.day}</span>
                </div>
              )
            })}
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-white/12 pt-4">
            <span className="text-xs text-white/60">This week · {tab}</span>
            <span className="font-serif-display text-2xl text-white">+18% ↑</span>
          </div>
        </div>
      </div>
    </section>
  )
}
