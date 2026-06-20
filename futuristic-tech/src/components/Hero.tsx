import { motion } from "motion/react"
import { ChevronRight, Play } from "lucide-react"
import { VideoBg } from "./VideoBg"
import { SPECS } from "@/data"

export function Hero() {
  return (
    <section
      id="top"
      className="crt-scanlines relative flex min-h-screen w-full flex-col overflow-hidden"
    >
      <VideoBg />

      {/* Glowing grid horizon floor */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-10 h-[44vh]">
        <div className="grid-horizon absolute inset-0" />
      </div>

      {/* Synthwave sun */}
      <div
        className="float-y pointer-events-none absolute left-1/2 top-[26%] z-[5] h-64 w-64 -translate-x-1/2 rounded-full"
        style={{
          background:
            "linear-gradient(180deg, #ffe24a 0%, #ff7b2e 45%, #ff2e97 100%)",
          filter: "blur(2px)",
          boxShadow: "0 0 120px 40px rgba(255,46,151,0.45)",
          maskImage:
            "repeating-linear-gradient(to bottom, #000 0 14px, transparent 14px 18px), linear-gradient(to bottom, #000 55%, transparent 100%)",
          WebkitMaskImage:
            "repeating-linear-gradient(to bottom, #000 0 14px, transparent 14px 18px), linear-gradient(to bottom, #000 55%, transparent 100%)",
          WebkitMaskComposite: "source-in",
          maskComposite: "intersect",
        }}
      />

      {/* Content */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pb-24 pt-32 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
          className="mb-6 inline-flex w-fit items-center gap-2.5 rounded-full border border-neon-cyan/40 bg-void/50 px-4 py-1.5 backdrop-blur-sm"
        >
          <span className="pulse-dot h-2 w-2 rounded-full bg-neon-cyan" />
          <span className="hud-label">Transmission // Series&nbsp;9 online</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.23, 1, 0.32, 1] }}
          className="max-w-4xl font-display text-[clamp(2.4rem,8vw,5.5rem)] font-900 uppercase leading-[0.92] tracking-tight"
        >
          <span className="block text-ink">The future you</span>
          <span
            className="glitch chrome-text block"
            data-text="were promised."
          >
            were promised.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16, ease: [0.23, 1, 0.32, 1] }}
          className="mt-6 max-w-xl font-body text-base leading-relaxed text-ink-dim sm:text-lg"
        >
          <span className="neon-cyan font-mono">NOVA//DRIVE</span> is the
          synthwave-grade compute deck for builders — a cordless, mesh-linked
          tech product engineered for the tomorrow that 1985 swore was coming.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.24, ease: [0.23, 1, 0.32, 1] }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <button
            onClick={() =>
              document.querySelector("#comms")?.scrollIntoView({ behavior: "smooth" })
            }
            className="group inline-flex cursor-pointer items-center gap-2 rounded-sm px-7 py-3.5 text-sm btn-neon"
          >
            Request access
            <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
          <button
            onClick={() =>
              document.querySelector("#system")?.scrollIntoView({ behavior: "smooth" })
            }
            className="inline-flex cursor-pointer items-center gap-2 rounded-sm px-7 py-3.5 text-sm btn-ghost-neon"
          >
            <Play className="h-4 w-4 fill-current" />
            See the deck
          </button>
        </motion.div>

        {/* Spec ticker */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.34, ease: [0.23, 1, 0.32, 1] }}
          className="mt-14 grid max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-sm border border-neon-blue/30 bg-neon-blue/10 sm:grid-cols-4"
        >
          {SPECS.map((s) => (
            <div key={s.k} className="bg-void/70 px-4 py-4 text-center backdrop-blur-sm">
              <div className="neon-cyan font-display text-xl font-700 sm:text-2xl">{s.v}</div>
              <div className="mt-1 font-mono text-[0.62rem] uppercase tracking-[0.22em] text-ink-faint">
                {s.k}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
