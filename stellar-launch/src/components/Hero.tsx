import { motion } from "motion/react"
import { ArrowUpRight, Star, Trophy, Rocket } from "lucide-react"
import { VideoBg } from "./VideoBg"

const ease = [0.34, 1.56, 0.64, 1] as const

export function Hero() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section className="relative px-3 pt-24 pb-10 sm:px-6 sm:pt-28">
      {/* Clay-framed hero card */}
      <div className="clay relative mx-auto max-w-6xl overflow-hidden rounded-[44px] sm:rounded-[56px]">
        {/* video lives inside the clay frame */}
        <div className="relative min-h-[640px] sm:min-h-[720px]">
          <VideoBg />
          {/* legibility wash, tinted to the clay palette */}
          <div className="absolute inset-0 bg-gradient-to-b from-violet-200/40 via-violet-50/30 to-violet-100/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#efe9fb] via-transparent to-transparent" />

          {/* drifting clay blobs */}
          <span
            className="pointer-events-none absolute -left-10 top-16 h-40 w-40 rounded-full blur-2xl"
            style={{ background: "radial-gradient(circle,#f9a8d4,transparent 70%)", animation: "blob 14s ease-in-out infinite" }}
          />
          <span
            className="pointer-events-none absolute right-0 bottom-24 h-52 w-52 rounded-full blur-2xl"
            style={{ background: "radial-gradient(circle,#a5b4fc,transparent 70%)", animation: "blob 18s ease-in-out infinite reverse" }}
          />

          {/* floating clay badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6, rotate: -12 }}
            animate={{ opacity: 1, scale: 1, rotate: -8 }}
            transition={{ duration: 0.8, delay: 0.5, ease }}
            className="clay-chip absolute left-6 top-28 hidden items-center gap-2 rounded-3xl px-4 py-3 text-white sm:flex"
            style={{ ["--c1" as string]: "#fde68a", ["--c2" as string]: "#fdba74", animation: "floaty 7s ease-in-out infinite" }}
          >
            <Trophy className="h-5 w-5" strokeWidth={2.4} />
            <span className="font-display text-sm font-700">$2.4M in prizes</span>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.6, rotate: 12 }}
            animate={{ opacity: 1, scale: 1, rotate: 7 }}
            transition={{ duration: 0.8, delay: 0.7, ease }}
            className="clay-chip absolute bottom-44 right-8 hidden items-center gap-2 rounded-3xl px-4 py-3 text-white sm:flex"
            style={{ ["--c1" as string]: "#a5f3fc", ["--c2" as string]: "#38bdf8", animation: "floaty 8s ease-in-out infinite reverse" }}
          >
            <Rocket className="h-5 w-5" strokeWidth={2.4} />
            <span className="font-display text-sm font-700">40 countries</span>
          </motion.div>

          {/* center content */}
          <div className="relative z-10 flex min-h-[640px] flex-col items-center justify-center px-5 py-20 text-center sm:min-h-[720px]">
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, ease }}
              className="clay mb-7 inline-flex items-center gap-2 rounded-full px-5 py-2.5"
            >
              <Star className="h-4 w-4 text-clay-violet" fill="currentColor" />
              <span className="text-xs font-700 uppercase tracking-[0.28em] text-clay-violet-deep">
                Prize for ventures
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease }}
              className="font-display text-[clamp(3rem,9vw,7rem)] font-700 leading-[0.92] tracking-tight text-clay-ink"
            >
              Launch into
              <br />
              <span className="text-gradient-clay">the stars</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25, ease }}
              className="mt-7 max-w-xl text-base font-500 leading-relaxed text-clay-ink/80 sm:text-lg"
            >
              The Stellar Launch awards bridge bold visions with reality —
              non-dilutive prizes, world-class mentors and a stage that helps
              ventures soar.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4, ease }}
              className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
            >
              <button
                onClick={() => go("#entry")}
                className="clay-btn flex cursor-pointer items-center gap-2 rounded-3xl px-8 py-4 text-base font-700"
              >
                Send in your entry
                <ArrowUpRight className="h-5 w-5" strokeWidth={2.6} />
              </button>
              <button
                onClick={() => go("#prizes")}
                className="clay squish cursor-pointer rounded-3xl px-8 py-4 text-base font-700 text-clay-ink"
              >
                Explore the prizes
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
