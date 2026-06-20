import { motion } from "motion/react"
import { ArrowRight } from "lucide-react"
import { BackgroundVideo } from "./BackgroundVideo"

const EASE = [0.16, 1, 0.3, 1] as const

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
}

function PrimaryButton() {
  return (
    <a
      href="#pricing"
      className="group relative inline-flex cursor-pointer items-center justify-center"
    >
      {/* glow */}
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-vermillion opacity-20 blur-lg transition-opacity duration-300 group-hover:opacity-60"
      />
      <span
        className="relative inline-flex items-center gap-2 px-8 py-4 text-[0.95rem] font-semibold text-white transition-transform duration-300 group-hover:scale-[1.05]"
        style={{
          background: "linear-gradient(135deg, #FF3300 0%, #EE7926 100%)",
        }}
      >
        {/* inner glassy stroke */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 border-[1.5px] border-white/20"
        />
        {/* arrow slides in from the left on hover */}
        <ArrowRight className="size-0 -translate-x-2 opacity-0 transition-all duration-300 group-hover:size-4 group-hover:translate-x-0 group-hover:opacity-100" />
        Start free today
      </span>
    </a>
  )
}

function SecondaryButton() {
  return (
    <a
      href="#features"
      className="group relative inline-flex cursor-pointer items-center justify-center bg-white/90 px-8 py-4 text-[0.95rem] font-semibold text-ink backdrop-blur-md transition-all duration-300 hover:scale-[1.05] hover:bg-white"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 border-[1.5px] border-black/5"
      />
      See how it works
    </a>
  )
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-32">
      {/* Oversized ghost wordmark — pure Exaggerated Minimalism */}
      <span
        aria-hidden="true"
        className="type-giant pointer-events-none absolute -right-6 top-24 select-none text-[22vw] leading-none text-ink/[0.035] sm:top-16"
      >
        BILL
      </span>

      <div className="mx-auto max-w-[1400px] px-5 pb-10 sm:px-8">
        <motion.div variants={stagger} initial="hidden" animate="show">
          {/* overline */}
          <motion.div
            variants={item}
            className="flex items-center gap-3 text-ink/60"
          >
            <span className="h-px w-10 bg-ink/30" />
            <span className="overline">Invoicing, stripped to the essential</span>
          </motion.div>

          {/* MEGA headline */}
          <motion.h1
            variants={item}
            className="type-giant type-mega mt-7 max-w-[16ch] text-ink"
          >
            Manage your store while you save{" "}
            <span className="relative inline-block text-vermillion">
              3×
              <motion.span
                aria-hidden="true"
                className="absolute -bottom-1 left-0 h-[6px] w-full bg-vermillion"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, delay: 0.9, ease: EASE }}
                style={{ transformOrigin: "left" }}
              />
            </span>{" "}
            on cost.
          </motion.h1>

          {/* subhead */}
          <motion.p
            variants={item}
            className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl"
          >
            ClearInvoice takes the hassle out of billing with
            ruthlessly simple tools. One number. Zero clutter. Get paid.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={item} className="mt-10 flex flex-wrap gap-4">
            <PrimaryButton />
            <SecondaryButton />
          </motion.div>

          {/* social proof */}
          <motion.div
            variants={item}
            className="mt-10 flex items-center gap-4"
          >
            <div className="flex -space-x-3">
              {[
                "linear-gradient(135deg,#FF3300,#EE7926)",
                "linear-gradient(135deg,#0a0a0a,#3a3a3a)",
                "linear-gradient(135deg,#e7d04c,#31fb78)",
              ].map((bg, i) => (
                <span
                  key={i}
                  className="inline-block h-9 w-9 rounded-full border-2 border-paper"
                  style={{ background: bg }}
                  aria-hidden="true"
                />
              ))}
            </div>
            <p className="overline text-ink/70">
              Trusted by 210K+ stores worldwide
            </p>
          </motion.div>
        </motion.div>

        {/* Framed video panel — sharp black frame keeps black/white dominance */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: EASE }}
          className="relative mt-16 border-[1.5px] border-ink bg-ink"
        >
          <div className="relative aspect-[16/8] w-full overflow-hidden sm:aspect-[16/6]">
            <BackgroundVideo />
            {/* corner label, editorial */}
            <div className="absolute left-0 top-0 z-10 bg-vermillion px-4 py-2">
              <span className="overline text-white">Live ledger</span>
            </div>
            <div className="absolute bottom-0 right-0 z-10 bg-paper px-4 py-2">
              <span className="overline text-ink">/ 00 — real-time</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
