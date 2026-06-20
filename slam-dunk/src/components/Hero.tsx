import { motion, useReducedMotion } from "motion/react"
import { ArrowDownRight, Star } from "lucide-react"
import { Button } from "@/components/ui/button"

function Sneaker() {
  // Inline SVG block sneaker — self-contained, no external image.
  return (
    <svg viewBox="0 0 320 200" className="w-full max-w-[420px]" aria-hidden="true">
      <g stroke="var(--ink)" strokeWidth="5" strokeLinejoin="round">
        {/* sole */}
        <path d="M20 158 L300 158 L300 178 L34 178 Q20 178 20 164 Z" fill="var(--ink)" />
        <rect x="20" y="148" width="280" height="14" fill="var(--paper)" />
        {/* body */}
        <path
          d="M28 150 L28 96 Q28 70 64 64 L150 50 Q176 46 196 64 L246 104 Q300 112 300 138 L300 150 Z"
          fill="var(--pink)"
        />
        {/* toe block */}
        <path d="M28 150 L28 110 L96 110 L96 150 Z" fill="var(--cyan)" />
        {/* ankle collar */}
        <path d="M150 50 Q176 46 196 64 L196 96 L150 96 Z" fill="var(--yellow)" />
        {/* swoosh-ish stripe */}
        <path d="M96 130 Q170 92 250 120" fill="none" strokeWidth="9" stroke="var(--ink)" />
        {/* laces */}
        <path d="M120 78 L168 70 M122 92 L172 84 M126 106 L178 100" strokeWidth="5" />
      </g>
    </svg>
  )
}

export default function Hero() {
  const reduce = useReducedMotion()

  return (
    <section id="top" className="relative overflow-hidden border-b-[3px] border-ink bg-paper">
      {/* background grid + halftone wash */}
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-70" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-purple/20 halftone"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:gap-12 lg:pb-24 lg:pt-20">
        {/* LEFT — copy block */}
        <div className="relative">
          <span className="inline-flex items-center gap-2 border-[3px] border-ink bg-green px-3 py-1.5 font-display text-xs uppercase tracking-widest text-ink shadow-block-sm">
            <Star className="size-4 fill-ink" /> Drop 09 — Live Now
          </span>

          <h1 className="mt-6 font-display text-[clamp(3rem,11vw,7rem)] leading-[0.86] uppercase tracking-tight text-ink">
            <span className="block">Own</span>
            <span className="block text-pink" style={{ WebkitTextStroke: "3px var(--ink)" }}>
              The
            </span>
            <span className="inline-block -rotate-2 bg-cyan px-3 shadow-block">Court</span>
          </h1>

          <p className="mt-7 max-w-md font-sans text-lg font-medium leading-relaxed text-ink/80">
            Basketball gear engineered for explosive play. Bold colorways, brutal grip,
            and bounce you can feel. No half-measures. No quiet games.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button
              size="lg"
              onClick={() => document.querySelector("#drops")?.scrollIntoView({ behavior: "smooth" })}
            >
              Shop The Drop <ArrowDownRight className="size-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => document.querySelector("#tech")?.scrollIntoView({ behavior: "smooth" })}
            >
              See The Tech
            </Button>
          </div>

          {/* mini stat blocks */}
          <div className="mt-10 grid max-w-md grid-cols-3 gap-3">
            {[
              { v: "13%", l: "More spring" },
              { v: "9.6oz", l: "Featherweight" },
              { v: "4.9★", l: "Baller rated" },
            ].map((s) => (
              <div
                key={s.l}
                className="border-[3px] border-ink bg-card px-3 py-3 shadow-block-sm"
              >
                <div className="font-display text-2xl text-ink">{s.v}</div>
                <div className="font-sans text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  {s.l}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — block stage with sneaker + bouncing ball */}
        <div className="relative">
          <div className="relative border-[4px] border-ink bg-yellow p-6 shadow-block-lg sm:p-10">
            {/* corner tag */}
            <span className="absolute -left-3 -top-4 z-10 -rotate-6 border-[3px] border-ink bg-pink px-3 py-1 font-display text-xs uppercase tracking-widest text-ink shadow-block-sm">
              RISER 1
            </span>
            <span className="absolute -right-3 top-6 z-10 rotate-6 border-[3px] border-ink bg-cyan px-3 py-1 font-display text-sm text-ink shadow-block-sm">
              $165
            </span>

            <div className="absolute inset-4 stripe-band opacity-[0.08]" aria-hidden="true" />

            <div className="relative flex items-center justify-center py-4">
              <Sneaker />
            </div>

            {/* bouncing basketball */}
            <div className="relative mt-2 flex h-20 items-end justify-center">
              <motion.div
                aria-hidden="true"
                className="size-14"
                animate={reduce ? undefined : { y: [0, -46, 0] }}
                transition={
                  reduce
                    ? undefined
                    : { duration: 1.2, repeat: Infinity, ease: [0.5, 0, 0.5, 1] }
                }
              >
                <svg viewBox="0 0 40 40" className="size-14 drop-shadow-[3px_3px_0_var(--ink)]">
                  <circle cx="20" cy="20" r="18" fill="var(--orange)" stroke="var(--ink)" strokeWidth="3" />
                  <path
                    d="M2 20h36M20 2v36M7 7c8 6 8 20 0 26M33 7c-8 6-8 20 0 26"
                    fill="none"
                    stroke="var(--ink)"
                    strokeWidth="2.2"
                  />
                </svg>
              </motion.div>
            </div>
          </div>

          {/* floating sticker */}
          <div className="absolute -bottom-5 -left-4 rotate-[-8deg] border-[3px] border-ink bg-green px-4 py-2 font-display text-sm uppercase tracking-wide text-ink shadow-block">
            Free 2-day ship
          </div>
        </div>
      </div>
    </section>
  )
}
