import { useState } from "react"
import { motion, AnimatePresence, useReducedMotion } from "motion/react"
import { Squish } from "./Squish"

const TABS = [
  {
    key: "press",
    label: "Press response",
    title: "Buttons that push back",
    body: "Tap and hold — controls compress to 0.95 scale, then bounce home on a spring. It is the closest a screen gets to a real button.",
  },
  {
    key: "drag",
    label: "Drag & settle",
    title: "Cards that settle",
    body: "Fling a card and it overshoots, then eases into place with bounce-damping. Reorg your org chart by feel, not by form.",
  },
  {
    key: "morph",
    label: "Living blobs",
    title: "Surfaces that breathe",
    body: "Idle widgets gently morph their corners — never static, never busy. The whole UI feels warm, clay-like and alive.",
  },
]

export function Showcase() {
  const reduce = useReducedMotion()
  const [tab, setTab] = useState(TABS[0].key)
  const [count, setCount] = useState(0)
  const current = TABS.find((t) => t.key === tab)!

  return (
    <section id="showcase" className="relative px-4 sm:px-6 py-24">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 lg:grid-cols-2">
        {/* interactive playground */}
        <div className="clay relative order-2 lg:order-1 grid min-h-[24rem] place-items-center rounded-[2.5rem] p-10">
          <AnimatePresence mode="wait">
            {tab === "press" && (
              <motion.div
                key="press"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="text-center"
              >
                <Squish
                  onClick={() => setCount((c) => c + 1)}
                  className="jelly gloss mx-auto grid h-40 w-40 place-items-center rounded-full text-2xl font-black text-ink"
                >
                  Squish me
                </Squish>
                <p className="mt-6 text-sm font-bold text-mist">
                  Pressed{" "}
                  <span className="rounded-full bg-ink px-2.5 py-0.5 text-jelly">{count}</span>{" "}
                  times
                </p>
              </motion.div>
            )}

            {tab === "drag" && (
              <motion.div
                key="drag"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid w-full max-w-xs gap-3"
              >
                {["Mara", "Diego", "Aiko"].map((n, i) => (
                  <motion.div
                    key={n}
                    drag={reduce ? false : "x"}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.5}
                    whileDrag={{ scale: 1.05, rotate: i % 2 ? 2 : -2 }}
                    dragTransition={{ bounceStiffness: 320, bounceDamping: 14 }}
                    className="clay-inset flex cursor-grab items-center gap-3 rounded-2xl p-3 active:cursor-grabbing"
                  >
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-jelly text-xs font-black text-ink">
                      {n[0]}
                    </span>
                    <span className="text-sm font-bold text-ink">{n}</span>
                    <span className="ml-auto text-[11px] font-bold text-mist">drag me →</span>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {tab === "morph" && (
              <motion.div
                key="morph"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
              >
                <div className="animate-blob animate-bob h-44 w-44 jelly gloss" />
                <p className="mt-6 text-center text-sm font-bold text-mist">always breathing</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* copy + tabs */}
        <div className="order-1 lg:order-2">
          <h2 className="text-balance text-4xl sm:text-5xl font-black tracking-tight text-ink">
            Feel every interaction
          </h2>
          <p className="mt-4 text-lg text-ink-soft">
            Talvex is built on spring physics and material response. Try it right here —
            switch a mode and play.
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {TABS.map((t) => (
              <Squish
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`rounded-full px-5 py-3 text-sm font-bold ${
                  tab === t.key ? "jelly-ink gloss text-white" : "clay text-ink-soft squish-deep"
                }`}
              >
                {t.label}
              </Squish>
            ))}
          </div>

          <motion.div
            key={current.key}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-7 clay-inset rounded-3xl p-6"
          >
            <h3 className="text-xl font-extrabold text-ink">{current.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{current.body}</p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
