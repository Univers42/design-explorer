import { useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import { Check, Plane, CircleDollarSign, Laptop2, GripHorizontal } from "lucide-react"
import { PEOPLE } from "@/data"
import { Squish } from "./Squish"

/** Tactile dashboard preview: draggable card + squishy toggles + clay tiles. */
export function DashboardCard() {
  const reduce = useReducedMotion()
  const [ptoOn, setPtoOn] = useState(true)
  const [pay, setPay] = useState(72)
  const [approved, setApproved] = useState<number[]>([0])

  return (
    <motion.div
      drag={reduce ? false : true}
      dragConstraints={{ left: -16, right: 16, top: -16, bottom: 16 }}
      dragElastic={0.18}
      whileDrag={{ scale: 1.02, rotate: -1 }}
      dragTransition={{ bounceStiffness: 300, bounceDamping: 18 }}
      className="clay relative w-full max-w-lg cursor-grab rounded-[2.25rem] p-5 active:cursor-grabbing"
    >
      {/* grab handle */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-jelly text-xs font-black">T</span>
          <span className="text-sm font-extrabold text-ink">Today</span>
        </div>
        <GripHorizontal className="h-5 w-5 text-mist" />
      </div>

      {/* stat tiles */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { k: "People", v: "248", tint: "#FFD85F" },
          { k: "Open roles", v: "12", tint: "#87CEEB" },
          { k: "On leave", v: "7", tint: "#FF9ECD" },
        ].map((t) => (
          <motion.div
            key={t.k}
            whileHover={reduce ? undefined : { y: -3, scale: 1.03 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 320, damping: 16 }}
            className="clay-inset rounded-3xl p-3 text-center"
          >
            <div
              className="mx-auto mb-1.5 h-1.5 w-8 rounded-full"
              style={{ background: t.tint }}
            />
            <div className="text-2xl font-black text-ink">{t.v}</div>
            <div className="text-[11px] font-bold text-mist">{t.k}</div>
          </motion.div>
        ))}
      </div>

      {/* squishy toggle: time-off */}
      <div className="mt-4 clay-inset flex items-center justify-between rounded-3xl p-4">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-full jelly gloss">
            <Plane className="h-4 w-4 text-ink" />
          </span>
          <div>
            <div className="text-sm font-bold text-ink">Auto-approve PTO</div>
            <div className="text-[11px] text-mist">under 3 days</div>
          </div>
        </div>
        <Squish
          onClick={() => setPtoOn((v) => !v)}
          className="relative h-8 w-14 rounded-full chrome"
          aria-pressed={ptoOn}
          aria-label="Auto-approve PTO"
        >
          <motion.span
            layout
            transition={{ type: "spring", stiffness: 500, damping: 26 }}
            className={`absolute top-1 h-6 w-6 rounded-full shadow ${ptoOn ? "right-1 bg-ink" : "left-1 bg-white"}`}
          >
            {ptoOn && (
              <Check className="absolute inset-0 m-auto h-3.5 w-3.5 text-jelly" />
            )}
          </motion.span>
        </Squish>
      </div>

      {/* tactile pay slider */}
      <div className="mt-4 clay-inset rounded-3xl p-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="flex items-center gap-2 text-sm font-bold text-ink">
            <CircleDollarSign className="h-4 w-4 text-jelly-deep" /> Comp band
          </span>
          <span className="rounded-full jelly-ink gloss px-3 py-1 text-xs font-black text-white">
            {pay}k
          </span>
        </div>
        <input
          type="range"
          min={40}
          max={120}
          value={pay}
          onChange={(e) => setPay(Number(e.target.value))}
          aria-label="Compensation band"
          className="h-3 w-full cursor-pointer appearance-none rounded-full bg-putty-deep accent-[#FFD85F]
            [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:appearance-none
            [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-jelly
            [&::-webkit-slider-thumb]:shadow-[0_3px_8px_rgba(244,197,51,0.6),inset_0_-2px_3px_rgba(180,130,0,0.4)]
            [&::-moz-range-thumb]:h-6 [&::-moz-range-thumb]:w-6 [&::-moz-range-thumb]:rounded-full
            [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-jelly"
        />
      </div>

      {/* people row with bounce-approve */}
      <div className="mt-4 clay-inset rounded-3xl p-3">
        <div className="mb-2 px-1 text-[11px] font-bold uppercase tracking-wider text-mist">
          Onboarding today
        </div>
        <div className="flex flex-col gap-2">
          {PEOPLE.map((p, i) => {
            const done = approved.includes(i)
            return (
              <div key={p.name} className="flex items-center gap-3 rounded-2xl bg-white/60 p-2 pr-2">
                <span
                  className="grid h-9 w-9 place-items-center rounded-full text-xs font-black text-ink"
                  style={{ background: p.tint }}
                >
                  {p.initials}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-bold text-ink">{p.name}</div>
                  <div className="flex items-center gap-1 text-[11px] text-mist">
                    <Laptop2 className="h-3 w-3" /> {p.role}
                  </div>
                </div>
                <Squish
                  onClick={() =>
                    setApproved((a) => (a.includes(i) ? a.filter((x) => x !== i) : [...a, i]))
                  }
                  className={`rounded-full px-3 py-1.5 text-xs font-extrabold ${
                    done ? "jelly gloss text-ink" : "chrome text-ink-soft"
                  }`}
                >
                  {done ? "✓ Set" : "Approve"}
                </Squish>
              </div>
            )
          })}
        </div>
      </div>
    </motion.div>
  )
}
