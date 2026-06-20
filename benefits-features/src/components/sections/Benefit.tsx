import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Plus, Minus, Target, ArrowUpRight } from "lucide-react"
import { PILLS, TABS } from "@/data"
import { cn } from "@/lib/utils"

const ease = [0.22, 1, 0.36, 1] as const

export default function Benefit() {
  const [active, setActive] = useState<string>("connections")

  return (
    <section id="benefit" className="overflow-hidden py-20 lg:py-28">
      <div className="mx-auto w-[92%] max-w-[1320px]">
        {/* Section folio */}
        <div className="rule-heavy flex items-baseline justify-between gap-4 pt-4">
          <span className="label-mono text-vermillion">Section A · The Benefit</span>
          <span className="label-mono text-ink-faint">Page 02</span>
        </div>

        <div className="grid grid-cols-1 items-start gap-12 pt-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT COLUMN (spec) */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, ease }}
              className="flex items-center gap-2"
            >
              <span className="size-2 rounded-full bg-vermillion" />
              <span className="label-mono text-ink">The benefit</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.08, ease }}
              className="mt-6 mb-8 font-serif tracking-[-0.025em] text-ink"
              style={{ fontWeight: 500, fontSize: "clamp(1.7rem, 5.5vw, 4.2rem)", lineHeight: 1.04 }}
            >
              Explore our
              <br />
              <span className="italic">flexible</span> of activity.
            </motion.h2>

            {/* Pills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.16, ease }}
              className="mb-12 flex flex-wrap gap-3"
            >
              {PILLS.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="flex items-center gap-2 border border-ink bg-paper px-5 py-2.5 label-mono text-ink"
                >
                  <Icon className="size-[18px] text-ink-soft" />
                  {label}
                </span>
              ))}
            </motion.div>

            {/* Accordion tabs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.24, ease }}
              className="divide-y divide-ink/15 border-y border-ink"
            >
              {TABS.map((tab) => {
                const isActive = active === tab.id
                return (
                  <div
                    key={tab.id}
                    className={cn(
                      "overflow-hidden transition-colors duration-300",
                      isActive ? "bg-card" : "hover:bg-ink/5 cursor-pointer"
                    )}
                  >
                    <button
                      onClick={() => setActive(isActive ? "" : tab.id)}
                      aria-expanded={isActive}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 p-6 text-left md:p-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-inset"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="label-mono text-vermillion">
                          {String(TABS.indexOf(tab) + 1).padStart(2, "0")}
                        </span>
                        <span className="font-serif text-[22px] text-ink" style={{ fontWeight: 500 }}>
                          {tab.title}
                        </span>
                      </span>
                      <span className="relative grid size-7 place-items-center border border-ink">
                        <AnimatePresence mode="wait" initial={false}>
                          {isActive ? (
                            <motion.span
                              key="minus"
                              initial={{ opacity: 0, rotate: -90 }}
                              animate={{ opacity: 1, rotate: 0 }}
                              exit={{ opacity: 0, rotate: 90 }}
                              transition={{ duration: 0.2 }}
                            >
                              <Minus className="size-4 text-ink" />
                            </motion.span>
                          ) : (
                            <motion.span
                              key="plus"
                              initial={{ opacity: 0, rotate: 90 }}
                              animate={{ opacity: 1, rotate: 0 }}
                              exit={{ opacity: 0, rotate: -90 }}
                              transition={{ duration: 0.2 }}
                            >
                              <Plus className="size-4 text-ink" />
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          key="content"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease }}
                        >
                          <p className="px-6 pb-7 font-sans text-[1.02rem] leading-[1.6] text-ink-soft md:px-7">
                            {tab.body}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </motion.div>
          </div>

          {/* RIGHT COLUMN (spec) — editorial feature card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease }}
            className="h-full lg:col-span-7"
          >
            <div className="flex h-full min-h-[560px] flex-col gap-8 border-[3px] border-ink bg-card p-7 md:p-9 xl:flex-row xl:p-12">
              {/* Left side of card — text & button */}
              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <Target className="size-5 text-vermillion" />
                    <span className="label-mono text-ink" style={{ fontWeight: 600 }}>
                      EST — 1997
                    </span>
                  </div>
                  <p className="mt-5 max-w-[280px] font-sans text-[1.12rem] leading-[1.6] text-ink-faint">
                    Smart features designed to move with you — fast, flexible,
                    and built for everyday action.
                  </p>
                </div>

                <div className="mt-10">
                  <h3
                    className="mb-8 font-serif tracking-[-0.02em] text-ink"
                    style={{ fontWeight: 500, fontSize: "clamp(1.7rem, 5vw, 46px)", lineHeight: 1.08 }}
                  >
                    Visionary
                    <br />
                    <span className="italic text-vermillion">Precision Play</span>
                  </h3>
                  <button
                    onClick={() =>
                      document.querySelector("#features")?.scrollIntoView({ behavior: "smooth" })
                    }
                    className="group inline-flex cursor-pointer items-center gap-2 border-2 border-ink bg-paper px-6 py-3 label-mono text-ink transition-colors hover:bg-ink hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-card"
                  >
                    Browse the desk
                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>

              {/* Right side of card — editorial "plate" with index numerals */}
              <div className="relative flex-1 overflow-hidden border border-ink bg-ink text-paper">
                {/* halftone-ish grid texture */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.14]"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(244,241,234,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(244,241,234,0.6) 1px, transparent 1px)",
                    backgroundSize: "28px 28px",
                  }}
                />
                <div className="relative flex h-full flex-col justify-between p-7 md:p-8">
                  <span className="label-mono text-paper/70">Plate / Figure 04</span>
                  <div>
                    <span
                      className="tnum block font-serif leading-[0.82] text-paper"
                      style={{ fontWeight: 700, fontSize: "clamp(4rem, 16vw, 11rem)" }}
                    >
                      04
                    </span>
                    <p className="mt-4 max-w-[34ch] font-sans text-paper/85 leading-relaxed">
                      A comprehensive collection of sporting goods, tailored for
                      maximum performance and everyday agility.
                    </p>
                  </div>
                  <div className="flex items-center justify-between border-t border-paper/25 pt-4">
                    <span className="label-mono text-paper/70">Field-tested</span>
                    <span className="label-mono text-vermillion">Continued →</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
