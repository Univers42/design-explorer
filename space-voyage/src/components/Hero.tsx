import { motion } from "motion/react"
import { ArrowUpRight, Sparkle, ArrowDown } from "lucide-react"
import { VideoBg } from "@/components/VideoBg"
import { Button } from "@/components/ui/button"
import { STATS } from "@/data"

const words = "Venture past our sky, the slow way out".split(" ")

function go(href: string) {
  const el = document.querySelector(href)
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-4 pb-16 pt-28 text-center sm:pt-32"
    >
      <VideoBg />

      {/* organic floating clay pebbles */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        <div className="breathe absolute -left-10 top-1/4 size-40 rounded-organic bg-sand/20 blur-2xl" />
        <div
          className="breathe absolute -right-8 bottom-1/4 size-52 rounded-organic-2 bg-olive/20 blur-3xl"
          style={{ animationDelay: "-3s" }}
        />
      </div>

      <div className="relative z-20 mx-auto max-w-4xl">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-7 inline-flex items-center gap-2 rounded-full glass-warm px-1.5 py-1.5 pr-4 text-cream"
        >
          <span className="inline-flex items-center gap-1 rounded-full bg-cream px-3 py-1 text-xs font-semibold text-terracotta-deep">
            <Sparkle className="size-3" />
            New
          </span>
          <span className="text-sm font-medium text-cream/95">
            Maiden crewed voyage to Mars arrives 2026
          </span>
        </motion.div>

        {/* Heading — word-by-word blur-in from below */}
        <h1 className="font-serif text-[2.75rem] font-medium leading-[1.02] tracking-tight text-cream drop-shadow-[0_2px_18px_rgba(58,44,32,0.45)] sm:text-6xl md:text-7xl">
          {words.map((w, i) => (
            <motion.span
              key={i}
              className="mr-[0.28em] inline-block"
              initial={{ opacity: 0, y: 28, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                duration: 0.7,
                delay: 0.15 + i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {w === "slow" ? <em className="italic text-sand">{w}</em> : w}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-cream/90 sm:text-lg"
        >
          Handmade, soil-scrubbed expeditions beyond Earth. Terracotta cabins,
          living gardens and stone observatories — built by hand, flown the
          patient way.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Button size="lg" onClick={() => go("#launch")} className="w-full sm:w-auto">
            Claim a spot
            <ArrowUpRight className="size-5" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => go("#voyages")}
            className="w-full border-cream/40 text-cream hover:bg-cream/10 sm:w-auto"
          >
            Browse the chart
          </Button>
        </motion.div>
      </div>

      {/* Stat strip on warm glass */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 mt-14 grid w-full max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-3xl glass-warm sm:grid-cols-4"
      >
        {STATS.map((s) => (
          <div key={s.label} className="px-4 py-5 text-center">
            <div className="font-serif text-2xl text-cream sm:text-3xl">{s.value}</div>
            <div className="mt-1 text-xs font-medium uppercase tracking-wide text-cream/75">
              {s.label}
            </div>
          </div>
        ))}
      </motion.div>

      <motion.button
        type="button"
        onClick={() => go("#voyages")}
        aria-label="Scroll to voyages"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="relative z-20 mt-10 grid size-11 cursor-pointer place-items-center rounded-full border border-cream/40 text-cream/90 transition-colors hover:bg-cream/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream/60"
      >
        <ArrowDown className="size-5 breathe" />
      </motion.button>
    </section>
  )
}
