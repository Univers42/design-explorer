import { motion } from "motion/react"
import { ArrowDownRight } from "lucide-react"
import { Marquee } from "./Marquee"

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="top" className="relative bg-white pt-24 md:pt-28">
      {/* Top meta bar */}
      <div className="mx-auto max-w-[1320px] px-5 md:px-8">
        <div className="flex items-center justify-between border-b border-black py-3">
          <span className="mono-label">AI Designer Agency</span>
          <span className="mono-label hidden sm:inline">Est. 2015 — Worldwide</span>
          <span className="mono-label">N° 11 / 50</span>
        </div>
      </div>

      {/* Headline grid */}
      <div className="mx-auto max-w-[1320px] px-5 pt-8 md:px-8 md:pt-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-9">
            <motion.h1
              className="font-display font-black uppercase leading-[0.86] tracking-[-0.03em] text-[clamp(3.2rem,13vw,11rem)]"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.08 } } }}
            >
              {["Design", "in", "pure"].map((w, i) => (
                <motion.span
                  key={i}
                  className="mr-[0.18em] inline-block"
                  variants={{
                    hidden: { y: "110%", opacity: 0 },
                    show: { y: 0, opacity: 1, transition: { duration: 0.7, ease } },
                  }}
                >
                  {w}
                </motion.span>
              ))}
              <motion.span
                className="block italic font-normal"
                variants={{
                  hidden: { y: "110%", opacity: 0 },
                  show: { y: 0, opacity: 1, transition: { duration: 0.7, ease } },
                }}
              >
                black <span className="not-italic">&amp;</span> white.
              </motion.span>
            </motion.h1>
          </div>

          {/* Mono mark */}
          <motion.div
            className="hidden items-end justify-end lg:col-span-3 lg:flex"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease, delay: 0.3 }}
          >
            <MonoMark />
          </motion.div>
        </div>

        {/* Sub row */}
        <motion.div
          className="mt-10 grid grid-cols-1 gap-8 border-t border-black pt-8 md:grid-cols-12"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.5 }}
        >
          <p className="font-body text-lg leading-snug text-neutral-700 md:col-span-6 md:text-2xl">
            MONO is an AI-native design agency. We pair generative
            intelligence with editorial craft to build brands, sites and
            products with zero colour and zero compromise.
          </p>

          <div className="flex flex-col gap-4 md:col-span-3 md:col-start-7">
            <p className="mono-label text-neutral-500">Operating Mode</p>
            <p className="font-body text-base leading-relaxed text-neutral-800">
              Machines for volume. Humans for taste. Typography as the
              interface, the grid as the law.
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 md:col-span-3">
            <button
              type="button"
              onClick={() => go("#work")}
              className="invert-hover-fill mono-label flex w-full items-center justify-between gap-3 px-5 py-4"
            >
              See the Work <ArrowDownRight className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => go("#contact")}
              className="invert-hover mono-label flex w-full items-center justify-between gap-3 px-5 py-4"
            >
              Start a Project <ArrowDownRight className="size-4" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Full-bleed marquee divider */}
      <div className="mt-12 border-y-4 border-black bg-white">
        <Marquee />
      </div>
    </section>
  )
}

function MonoMark() {
  return (
    <svg
      viewBox="0 0 120 120"
      className="h-40 w-40 xl:h-52 xl:w-52"
      aria-hidden="true"
    >
      {/* half-black / half-white circle — the monochrome emblem */}
      <circle cx="60" cy="60" r="58" fill="none" stroke="#000" strokeWidth="2" />
      <path d="M60 2 A58 58 0 0 1 60 118 Z" fill="#000" />
      <circle cx="60" cy="31" r="14" fill="#fff" stroke="#000" strokeWidth="2" />
      <circle cx="60" cy="89" r="14" fill="#000" />
      <circle cx="60" cy="89" r="14" fill="none" stroke="#fff" strokeWidth="2" />
    </svg>
  )
}
