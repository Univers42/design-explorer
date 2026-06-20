import { motion, useReducedMotion } from "motion/react"
import { Play, ArrowRight } from "lucide-react"
import CinematicVideoBg from "./CinematicVideoBg"
import { STATS } from "@/data"

const title = ["Films", "rendered", "in", "the", "dark."]

export default function Hero() {
  const reduce = useReducedMotion()
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section
      id="top"
      className="letterbox grain relative flex min-h-[100svh] items-end overflow-hidden bg-black"
    >
      <CinematicVideoBg />

      <div className="relative z-30 mx-auto w-full max-w-7xl px-5 pb-[14vh] sm:px-8">
        {/* eyebrow */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-border bg-black/50 px-3.5 py-1.5 backdrop-blur-sm"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-gold glow-gold pulse-dot" />
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            OLED-native cinema studio
          </span>
        </motion.div>

        {/* cinema title — per-word reveal */}
        <h1 className="max-w-[18ch] font-serif text-[15vw] leading-[0.92] tracking-[-0.02em] sm:text-[10vw] lg:text-[7.5rem]">
          {title.map((w, i) => (
            <span key={w} className="mr-[0.22em] inline-block overflow-hidden align-top">
              <motion.span
                className={`inline-block ${
                  w === "dark." ? "text-gold-grad glow-gold" : "text-cinema"
                }`}
                initial={reduce ? false : { y: "110%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 0.85,
                  delay: 0.15 + i * 0.09,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 max-w-xl text-base text-muted-foreground sm:text-lg"
        >
          VANTA directs, grades and ships cinematic landing reels tuned for true
          black — where every lit pixel glows against an OLED void.
        </motion.p>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <button
            onClick={() => go("#contact")}
            className="ring-glow-gold group inline-flex cursor-pointer items-center gap-2 rounded-md bg-gold px-6 py-3 text-sm font-semibold text-black transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            Request early access
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </button>
          <button
            onClick={() => go("#reel")}
            className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-border bg-black/40 px-6 py-3 text-sm font-medium text-foreground backdrop-blur-sm transition-colors hover:border-white/25 hover:bg-surface-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
          >
            <Play className="size-4 text-gold" />
            Watch the reel
          </button>
        </motion.div>

        {/* stats strip */}
        <motion.dl
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.05 }}
          className="mt-12 grid max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-4"
        >
          {STATS.map((s) => (
            <div key={s.label} className="bg-surface-1/90 px-4 py-4 backdrop-blur-sm">
              <dt className="font-mono text-lg font-semibold text-gold sm:text-xl">
                {s.value}
              </dt>
              <dd className="mt-1 text-[11px] uppercase tracking-wider text-muted-foreground">
                {s.label}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}
