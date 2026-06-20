import { useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { FadeUp } from "./FadeUp"
import { COLORWAYS } from "@/data"
import { cn } from "@/lib/utils"

/** Inline sneaker silhouette so the showcase is fully self-contained (no external images). */
function SneakerArt({ accent }: { accent: string }) {
  return (
    <svg viewBox="0 0 320 180" className="h-auto w-full max-w-md drop-shadow-2xl" role="img" aria-label="VOLT sneaker">
      <defs>
        <linearGradient id="body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#27272a" />
          <stop offset="100%" stopColor="#0c0c0e" />
        </linearGradient>
      </defs>
      {/* sole */}
      <path d="M18 132 C 60 150, 250 152, 300 134 L 302 150 C 250 168, 60 166, 16 150 Z" fill={accent} />
      {/* carbon plate line */}
      <path d="M22 140 C 70 154, 248 156, 298 142" stroke="#08080a" strokeWidth="2" fill="none" opacity="0.4" />
      {/* upper */}
      <path
        d="M20 132 C 30 96, 70 86, 110 84 C 150 82, 168 60, 210 58 C 256 56, 286 78, 300 112 C 304 122, 302 130, 296 134 C 250 150, 60 148, 24 136 Z"
        fill="url(#body)"
        stroke="rgba(255,255,255,0.06)"
      />
      {/* knit texture */}
      {Array.from({ length: 8 }).map((_, i) => (
        <line key={i} x1={70 + i * 26} y1={92} x2={62 + i * 26} y2={128} stroke="rgba(255,255,255,0.05)" strokeWidth="2" />
      ))}
      {/* swoosh-style stripe */}
      <path d="M120 124 C 160 118, 210 92, 256 78 C 240 96, 200 122, 150 132 Z" fill={accent} opacity="0.95" />
      {/* laces */}
      {Array.from({ length: 4 }).map((_, i) => (
        <line key={i} x1={150 + i * 16} y1={84 - i * 4} x2={170 + i * 16} y2={92 - i * 4} stroke="rgba(255,255,255,0.5)" strokeWidth="3" strokeLinecap="round" />
      ))}
      {/* heel tab */}
      <rect x="292" y="98" width="14" height="22" rx="6" fill={accent} />
    </svg>
  )
}

export function Showcase() {
  const [active, setActive] = useState(0)
  const cw = COLORWAYS[active]

  return (
    <section id="showcase" className="scroll-mt-24 border-y border-white/10 bg-card/30 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <FadeUp>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-volt">The drop</p>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
            Four ways to <span className="font-serif italic text-volt">stand out</span>.
          </h2>
        </FadeUp>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-2">
          {/* Stage */}
          <FadeUp>
            <div
              className="relative grid aspect-[4/3] place-items-center overflow-hidden rounded-3xl border border-white/10 p-8 transition-colors duration-500"
              style={{ background: cw.grad }}
            >
              <div className="pointer-events-none absolute -right-10 -top-10 size-52 rounded-full blur-3xl" style={{ background: cw.accent, opacity: 0.25 }} />
              <AnimatePresence mode="wait">
                <motion.div
                  key={cw.name}
                  initial={{ opacity: 0, x: 40, rotate: -4 }}
                  animate={{ opacity: 1, x: 0, rotate: -8 }}
                  exit={{ opacity: 0, x: -40, rotate: 2 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <SneakerArt accent={cw.accent} />
                </motion.div>
              </AnimatePresence>
              <div className="absolute bottom-5 left-6">
                <span className="rounded-full bg-black/50 px-3 py-1 text-xs font-semibold tracking-wide text-white backdrop-blur">
                  {cw.tag}
                </span>
              </div>
            </div>
          </FadeUp>

          {/* Selector */}
          <FadeUp delay={0.1}>
            <div>
              <h3 className="text-3xl font-extrabold">{cw.name}</h3>
              <p className="mt-3 max-w-md text-muted-foreground">
                The same race-tuned VOLT chassis, finished in a colorway built to
                turn heads from the start line to the street.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {COLORWAYS.map((c, i) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setActive(i)}
                    aria-pressed={active === i}
                    aria-label={`Show ${c.name}`}
                    className={cn(
                      "group flex flex-col items-center gap-2 rounded-2xl border p-3 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt",
                      active === i ? "border-volt bg-white/5" : "border-white/10 hover:border-white/25"
                    )}
                  >
                    <span className="size-9 rounded-full ring-2 ring-white/10" style={{ background: c.grad }} />
                    <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground">
                      {c.name.split(" ")[0]}
                    </span>
                  </button>
                ))}
              </div>

              <a
                href="#buy"
                className="mt-9 inline-flex items-center gap-2 rounded-full bg-volt px-7 py-3.5 text-base font-bold text-[#08080a] transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                Get {cw.name}
              </a>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
