import { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"
import { Globe, AtSign, Send, Rss } from "lucide-react"
import { FOOTER_COLS } from "@/data"
import { Logo } from "./Logo"

const SOCIALS = [Globe, AtSign, Send, Rss]

export function ParallaxFooter() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  // Truck layer scrolls at a different speed than the background grid.
  const truckY = useTransform(scrollYProgress, [0, 1], [60, -120])
  const truckX = useTransform(scrollYProgress, [0, 1], ["-8%", "12%"])
  const bgY = useTransform(scrollYProgress, [0, 1], [-40, 60])

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" })

  return (
    <>
      {/* SPACER — "VIEW BELOW" */}
      <section className="grid h-[34vh] place-items-center border-b-[5px] border-ink bg-paper md:h-[24vh]">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-mono text-xs font-bold uppercase tracking-[0.5em] text-ink-soft/50"
        >
          View Below ↓
        </motion.p>
      </section>

      {/* PARALLAX CONTAINER */}
      <footer
        ref={ref}
        className="relative h-[88vh] min-h-[640px] overflow-hidden bg-acid"
      >
        {/* moving diagonal-stripe background layer */}
        <motion.div
          style={{ y: bgY }}
          className="absolute inset-0 -top-20 -bottom-20 diag-stripes opacity-25"
        />

        {/* giant tonal wordmark */}
        <div className="pointer-events-none absolute inset-x-0 bottom-2 flex justify-center overflow-hidden">
          <span className="font-display text-[26vw] leading-none text-ink/10">
            HAUL!
          </span>
        </div>

        {/* TOP-ALIGNED FOOTER CARD */}
        <div className="absolute top-0 z-30 w-full px-4 pt-10 sm:px-6 md:pt-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mx-auto max-w-[1320px] overflow-hidden border-[5px] border-ink bg-paper shadow-brutal-lg"
          >
            {/* top half */}
            <div className="flex flex-col justify-between gap-10 p-7 md:flex-row md:p-10">
              <div className="max-w-xs">
                <div className="flex items-center gap-3">
                  <Logo size={48} />
                  <span className="font-display text-3xl leading-none tracking-tight">
                    HAUL<span className="text-red">!</span>
                  </span>
                </div>
                <p className="mt-5 font-sans text-ink-soft">
                  The brutally honest freight network. We move it. You see it.
                  No black boxes, no hidden fees.
                </p>
                <button
                  onClick={scrollTop}
                  className="press mt-6 cursor-pointer border-[3px] border-ink bg-acid px-4 py-2 font-display text-sm uppercase shadow-brutal-sm"
                >
                  Back to top ↑
                </button>
              </div>

              <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
                {FOOTER_COLS.map((col) => (
                  <div key={col.head}>
                    <h4 className="border-b-[3px] border-ink pb-2 font-mono text-sm font-bold uppercase tracking-widest">
                      {col.head}
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {col.links.map((l) => (
                        <li key={l}>
                          <a
                            href="#top"
                            onClick={(e) => {
                              e.preventDefault()
                              scrollTop()
                            }}
                            className="cursor-pointer font-sans text-sm font-medium text-ink-soft underline-offset-4 hover:text-ink hover:underline hover:decoration-red hover:decoration-2"
                          >
                            {l}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* bottom bar */}
            <div className="flex flex-col items-center justify-between gap-4 border-t-[4px] border-ink bg-ink px-7 py-4 sm:flex-row md:px-10">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-paper">
                © 2026 HAUL! All Rights Reserved
              </p>
              <div className="flex gap-3">
                {SOCIALS.map((Icon, i) => (
                  <a
                    key={i}
                    href="#top"
                    aria-label={`HAUL on social ${i}`}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollTop()
                    }}
                    className="press grid h-10 w-10 cursor-pointer place-items-center border-[3px] border-paper bg-ink text-paper hover:bg-acid hover:text-ink"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* PARALLAX TRUCK LAYER (inline SVG, no external asset) */}
        <motion.div
          style={{ y: truckY, x: truckX }}
          className="pointer-events-none absolute inset-x-0 bottom-6 z-20 flex justify-center"
        >
          <BrutalTruck />
        </motion.div>
      </footer>
    </>
  )
}

function BrutalTruck() {
  return (
    <svg
      width="640"
      height="240"
      viewBox="0 0 640 240"
      className="w-[88%] max-w-[640px] drop-shadow-none"
      role="img"
      aria-label="HAUL freight truck"
    >
      <g stroke="#0a0a0a" strokeWidth="6" strokeLinejoin="round">
        {/* offset shadow blocks */}
        <rect x="60" y="56" width="320" height="118" fill="#0a0a0a" />
        <rect x="382" y="92" width="150" height="82" fill="#0a0a0a" />
        {/* trailer */}
        <rect x="50" y="46" width="320" height="118" fill="#fff" />
        {/* cab */}
        <path d="M372 82 H470 L520 124 V164 H372 Z" fill="#ff3b1d" />
        {/* window */}
        <rect x="392" y="98" width="68" height="34" fill="#2348ff" />
        {/* trailer stripes */}
        <line x1="50" y1="92" x2="370" y2="92" />
        <rect x="76" y="64" width="44" height="44" fill="#dfe104" />
        <text
          x="210"
          y="142"
          textAnchor="middle"
          fontFamily="'Archivo Black', sans-serif"
          fontSize="58"
          fill="#0a0a0a"
          stroke="none"
        >
          HAUL!
        </text>
        {/* wheels */}
        <circle cx="150" cy="176" r="34" fill="#0a0a0a" />
        <circle cx="150" cy="176" r="13" fill="#dfe104" />
        <circle cx="300" cy="176" r="34" fill="#0a0a0a" />
        <circle cx="300" cy="176" r="13" fill="#dfe104" />
        <circle cx="470" cy="176" r="34" fill="#0a0a0a" />
        <circle cx="470" cy="176" r="13" fill="#dfe104" />
        {/* ground */}
        <line x1="20" y1="212" x2="620" y2="212" strokeWidth="6" />
      </g>
    </svg>
  )
}
