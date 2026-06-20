import { motion } from "motion/react"
import { ArrowDownRight } from "lucide-react"
import { stats } from "@/data"

const go = (href: string) =>
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line bg-paper pt-16">
      {/* Faint structural module grid — Swiss scaffolding */}
      <div className="pointer-events-none absolute inset-0 mx-auto max-w-[1400px] grid-paper opacity-[0.5]" />

      <div className="relative mx-auto max-w-[1400px] px-5 md:px-10">
        {/* Top meta rule */}
        <div className="flex items-center justify-between border-b border-line-soft py-4">
          <span className="kicker">Pricing calculator / SaaS</span>
          <span className="kicker hidden sm:block">Est. 2019 — N 52.52° E 13.40°</span>
          <span className="kicker">No. 015 / 50</span>
        </div>

        {/* Display headline */}
        <div className="grid grid-cols-12 gap-x-4 pt-10 pb-6 md:pt-16">
          <div className="col-span-12 lg:col-span-9">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="text-[15vw] leading-[0.86] font-bold tracking-[-0.045em] sm:text-[12vw] lg:text-[9.5vw]"
            >
              Price
              <br />
              <span className="inline-flex items-baseline gap-[0.12em]">
                your
                <span className="relative inline-block px-[0.12em] text-paper">
                  <span className="absolute inset-0 -z-0 bg-accent" />
                  <span className="relative z-10">site</span>
                </span>
              </span>
              <br />
              <span className="text-muted-2">in seconds.</span>
            </motion.h1>
          </div>

          {/* Right column — abstract / index block */}
          <div className="col-span-12 mt-8 flex flex-col justify-end lg:col-span-3 lg:mt-0">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="border-l-2 border-ink pl-5"
            >
              <p className="kicker mb-3">The premise</p>
              <p className="max-w-xs text-base leading-snug text-ink">
                A deterministic pricing engine for premium websites. Configure the
                scope, read the number, ship the project.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Action rule */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="flex flex-col gap-4 border-y border-line py-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => go("#calculator")}
              className="group inline-flex h-14 cursor-pointer items-center gap-3 bg-ink px-7 text-base font-medium text-paper transition-colors hover:bg-accent"
            >
              Open the calculator
              <ArrowDownRight className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>
            <button
              onClick={() => go("#process")}
              className="inline-flex h-14 cursor-pointer items-center border border-ink px-7 text-base font-medium transition-colors hover:bg-ink hover:text-paper"
            >
              See the process
            </button>
          </div>
          <p className="max-w-sm text-sm leading-snug text-muted">
            Move four inputs. Get an exact estimate, the agency benchmark, and the
            freelancer benchmark — side by side.
          </p>
        </motion.div>

        {/* Stat band — modular grid of figures */}
        <div className="grid grid-cols-2 border-line-soft md:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 + i * 0.07 }}
              className="border-b border-line-soft px-1 py-7 [&:not(:nth-child(2n))]:border-r md:[&:not(:nth-child(2n))]:border-r-0 md:[&:not(:last-child)]:border-r"
            >
              <div className="tnum text-4xl font-bold tracking-tight md:text-5xl">
                {s.num}
              </div>
              <div className="kicker mt-2">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
