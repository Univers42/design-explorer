import { motion } from "motion/react"
import { ArrowDownRight, Aperture, Play } from "lucide-react"
import { FadingVideo } from "./FadingVideo"

export function Hero() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section
      id="top"
      className="light-leak relative flex min-h-[100svh] flex-col overflow-hidden"
    >
      {/* looping film-look video background + animated gradient fallback */}
      <FadingVideo />

      {/* warm tint + bottom fade so type stays legible */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[3]"
        style={{
          background:
            "linear-gradient(180deg, rgba(28,21,15,0.30) 0%, rgba(28,21,15,0.08) 30%, rgba(28,21,15,0.20) 60%, rgba(243,228,196,0.62) 92%, var(--color-cream) 100%)",
        }}
      />
      {/* sepia color wash */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[3] mix-blend-multiply"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 20%, transparent 40%, rgba(178,90,58,0.32) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col px-5 pb-16 pt-28 sm:px-8 sm:pt-32">
        {/* top reel meta bar */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-cream/85"
        >
          <span className="flex items-center gap-2">
            <Aperture className="size-3.5" /> ISO 400 · 35mm
          </span>
          <span className="date-stamp">▸ REC · 18·04·2026</span>
        </motion.div>

        {/* hero core */}
        <div className="flex flex-1 flex-col justify-center py-12">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="ticket mb-6 inline-flex w-fit items-center gap-2 rounded-frame px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink"
          >
            <span className="size-1.5 rounded-full bg-rust" />
            Slow travel, developed on film
          </motion.span>

          <h1 className="max-w-4xl font-display text-[3.4rem] leading-[0.92] text-cream sm:text-7xl lg:text-[6.6rem]">
            <motion.span
              initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="rgb-split block"
            >
              Travel the world
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="block italic text-pink"
              style={{ fontFamily: "'DM Serif Display', serif" }}
            >
              one frame at a time.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-7 max-w-xl text-base leading-relaxed text-cream/90 sm:text-lg"
          >
            Aetheris Voyage curates unhurried journeys to forgotten coasts and
            golden valleys — every itinerary exposed, travelled, and developed
            like a roll of film. Grain, light leaks and all.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.62 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              onClick={() => go("#journeys")}
              className="group inline-flex cursor-pointer items-center gap-2 rounded-frame bg-cream px-7 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-ink shadow-film transition-transform hover:-translate-y-0.5"
            >
              View the rolls
              <ArrowDownRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>
            <button
              onClick={() => go("#process")}
              className="inline-flex cursor-pointer items-center gap-2 rounded-frame border border-cream/60 bg-cream/10 px-6 py-3.5 font-mono text-xs uppercase tracking-[0.14em] text-cream backdrop-blur-sm transition-colors hover:bg-cream/20"
            >
              <Play className="size-3.5 fill-current" />
              How it works
            </button>
          </motion.div>
        </div>

        {/* bottom stats — exposure readout */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-3 gap-px overflow-hidden rounded-frame border border-cream/25 bg-cream/10 backdrop-blur-sm"
        >
          {[
            { k: "42", v: "Hand-built routes" },
            { k: "6", v: "Travellers max" },
            { k: "12k+", v: "Frames developed" },
          ].map((s) => (
            <div key={s.v} className="px-4 py-4 text-center sm:px-6">
              <div className="font-display text-3xl text-cream sm:text-4xl">
                {s.k}
              </div>
              <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-cream/75">
                {s.v}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
