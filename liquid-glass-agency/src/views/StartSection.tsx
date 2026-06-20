import { motion } from "motion/react"
import { HlsVideoBg } from "@/components/HlsVideoBg"
import { Reveal } from "@/components/Reveal"
import { START_HLS, STATS } from "@/data"

export function StartSection({ onContact }: { onContact: () => void }) {
  return (
    <section className="relative flex min-h-[88svh] items-center overflow-hidden">
      {/* HLS cinematic background, desaturated, with graceful gradient fallback */}
      <HlsVideoBg src={START_HLS} videoClassName="desaturate" />
      <div className="absolute inset-0 z-[1] bg-[#05070d]/70" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-[#05070d] via-transparent to-[#05070d]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-24 sm:px-6">
        <Reveal>
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-white/55">
            By the numbers
          </p>
          <h2 className="max-w-3xl font-heading text-4xl text-white text-balance sm:text-6xl">
            Speed of AI. Standards of a studio.
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70 text-pretty">
            A new model for design — where generative tooling does the heavy
            lifting and human judgement makes it sing.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 0.6,
                delay: i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="liquid-glass rounded-3xl p-6 sm:p-7"
            >
              <div className="font-heading text-4xl text-white sm:text-5xl">
                {s.value}
              </div>
              <div className="mt-2 text-sm text-white/65">{s.label}</div>
            </motion.div>
          ))}
        </div>

        <Reveal delay={0.1}>
          <button
            onClick={onContact}
            className="liquid-glass-strong mt-12 inline-flex cursor-pointer items-center justify-center rounded-full px-7 py-4 text-base font-medium text-white transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            See what we can build for you
          </button>
        </Reveal>
      </div>
    </section>
  )
}
