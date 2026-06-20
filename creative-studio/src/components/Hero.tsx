import { useRef } from "react"
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react"
import { ArrowUpRight, ChevronDown } from "lucide-react"
import { VideoBg } from "./VideoBg"
import { STATS } from "@/data"

function CountPlus({ value }: { value: number }) {
  return (
    <span
      className="display block text-foreground"
      style={{ fontSize: "clamp(1.6rem, 5vw, 3.6rem)" }}
    >
      <span className="text-accent-soft">+</span>
      {value}
    </span>
  )
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  // Layered parallax — background sinks slowly, foreground copy lifts faster.
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.18])
  const fgY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"])
  const veilOpacity = useTransform(scrollYProgress, [0, 0.8], [0.55, 0.95])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  const go = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="top"
      ref={ref}
      className="grain relative flex min-h-screen flex-col overflow-hidden"
    >
      {/* Layer 1 — video background (parallax) */}
      <motion.div
        className="absolute inset-0 -z-20"
        style={reduce ? undefined : { y: bgY, scale: bgScale }}
      >
        <VideoBg />
      </motion.div>

      {/* Layer 2 — readability veil + purple wash */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          opacity: reduce ? 0.7 : veilOpacity,
          background:
            "linear-gradient(180deg, rgba(10,10,15,0.65) 0%, rgba(10,10,15,0.25) 35%, rgba(10,10,15,0.85) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 mix-blend-soft-light"
        style={{
          background:
            "radial-gradient(80% 60% at 80% 20%, rgba(94,14,215,0.5), transparent 60%)",
        }}
      />

      {/* Foreground content (lifts on scroll) */}
      <motion.div
        className="relative z-10 flex min-h-screen flex-col"
        style={reduce ? undefined : { y: fgY, opacity: fade }}
      >
        {/* spacer for fixed nav */}
        <div className="h-20 shrink-0" />

        {/* Stats row — flex-1, right aligned (per spec) */}
        <div className="flex flex-1 items-center justify-end px-5 py-8 sm:px-8 md:px-12 md:py-0">
          <div className="flex gap-5 sm:gap-8 md:gap-10">
            {STATS.map((s, i) => (
              <motion.div
                key={s.label}
                className="text-right"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 + i * 0.12, duration: 0.6 }}
              >
                <CountPlus value={s.value} />
                <span className="mt-1 block whitespace-pre-line text-[10px] font-semibold uppercase leading-tight tracking-widest text-foreground/90 sm:text-xs md:text-sm">
                  {s.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom section */}
        <div className="flex flex-col gap-6 px-5 pb-10 sm:px-8 md:gap-10 md:px-12 md:pb-12">
          {/* Row A — tagline + CTA */}
          <div className="flex items-center justify-between gap-4">
            <p className="max-w-[150px] text-[10px] font-semibold uppercase tracking-widest text-foreground/80 sm:max-w-[160px] sm:text-xs md:max-w-xs md:text-sm">
              Shaping Bold
              <br />
              Visions Into Power
              <br />
              For Your Tribe
            </p>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                go("#contact")
              }}
              className="group flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap text-base font-semibold uppercase tracking-widest text-accent-soft transition-colors hover:text-white sm:text-xl md:text-2xl"
            >
              Work With Us
              <ArrowUpRight
                className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                size={18}
              />
            </a>
          </div>

          {/* Row B — description + big stacked heading */}
          <div className="flex items-end justify-between gap-3 sm:gap-4">
            <p className="w-[120px] shrink-0 text-left text-[9px] font-semibold uppercase tracking-widest text-foreground/75 sm:w-[180px] sm:text-xs md:w-[280px] md:text-right md:text-sm">
              Creative Studios Built Around Elevating Your Vision Into Striking
              Reality
            </p>
            <div className="text-right">
              {["Fearless", "Vision", "Delivered"].map((word, i) => (
                <motion.span
                  key={word}
                  className="display block uppercase leading-[0.9] text-foreground"
                  style={{ fontSize: "clamp(2.5rem, 12vw, 9rem)" }}
                  initial={{ opacity: 0, y: 60 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.35 + i * 0.14,
                    duration: 0.8,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {i === 1 ? <span className="text-stroke">{word}</span> : word}
                </motion.span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.button
        onClick={() => go("#story")}
        aria-label="Scroll to story"
        className="absolute bottom-4 left-1/2 z-20 -translate-x-1/2 cursor-pointer text-foreground/60 hover:text-accent-soft"
        animate={reduce ? undefined : { y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
      >
        <ChevronDown size={22} />
      </motion.button>
    </section>
  )
}
