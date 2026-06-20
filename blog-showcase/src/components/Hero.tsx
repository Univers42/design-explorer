import { motion } from "motion/react"
import { ArrowDown, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

/* Generative-feeling scatter of bioluminescent cells */
const CELLS = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  x: (i * 67) % 100,
  y: (i * 41) % 100,
  s: 6 + ((i * 13) % 22),
  d: 6 + ((i * 7) % 9),
  delay: (i % 5) * 0.6,
}))

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden px-5 pb-24 pt-36 md:pt-44"
    >
      {/* morphing cellular blobs */}
      <div
        aria-hidden
        className="morph absolute -left-24 top-20 -z-10 size-[34rem] bg-chloro/12 blur-3xl"
      />
      <div
        aria-hidden
        className="morph absolute -right-28 top-40 -z-10 size-[30rem] bg-bloom/12 blur-3xl [animation-delay:3s]"
      />

      {/* floating generative cells */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        {CELLS.map((c) => (
          <span
            key={c.id}
            className="absolute rounded-full bg-spore/40"
            style={{
              left: `${c.x}%`,
              top: `${c.y}%`,
              width: c.s,
              height: c.s,
              filter: "blur(1px)",
              animation: `float-slow ${c.d}s ease-in-out ${c.delay}s infinite, drift-glow ${c.d + 2}s ease-in-out ${c.delay}s infinite`,
            }}
          />
        ))}
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        {/* copy */}
        <div>
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
            className="inline-flex items-center gap-2 rounded-pod border border-chloro/30 bg-chloro/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-spore"
          >
            <Sparkles className="size-3.5" /> A living photography journal
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.33, 1, 0.68, 1] }}
            className="mt-6 font-display text-5xl font-medium leading-[0.98] tracking-[-0.03em] text-sap md:text-7xl"
          >
            Behind the
            <br />
            <span className="bio-gradient-text">lens.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16, ease: [0.33, 1, 0.68, 1] }}
            className="mt-6 max-w-[480px] text-lg font-medium leading-relaxed text-fern"
          >
            Thoughts, insights, and stories from my photography journey. Take a
            peek into my creative process and recent projects — grown like a
            living thing, frame by frame.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24, ease: [0.33, 1, 0.68, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <a href="#journal">
              <Button size="lg">View all posts</Button>
            </a>
            <a href="#process">
              <Button size="lg" variant="outline">
                The process
              </Button>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="mt-10 flex items-center gap-6 text-sm text-lichen"
          >
            <Stat n="120+" l="essays" />
            <span className="h-8 w-px bg-cell-wall/70" />
            <Stat n="9 yrs" l="behind the lens" />
            <span className="h-8 w-px bg-cell-wall/70" />
            <Stat n="6" l="living topics" />
          </motion.div>
        </div>

        {/* organic showpiece cell */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.33, 1, 0.68, 1] }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="blobby morph cell-surface glow-edge relative aspect-[4/5] overflow-hidden p-2">
            {/* generative SVG cell network */}
            <svg
              viewBox="0 0 400 500"
              className="absolute inset-0 size-full opacity-50"
              aria-hidden
            >
              <defs>
                <radialGradient id="g" cx="50%" cy="40%">
                  <stop offset="0%" stopColor="#8ff7c4" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#34e89e" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="200" cy="200" r="170" fill="url(#g)" />
              {[...Array(7)].map((_, i) => (
                <circle
                  key={i}
                  cx={90 + i * 35}
                  cy={120 + (i % 3) * 110}
                  r={26 + (i % 4) * 8}
                  fill="none"
                  stroke="#34e89e"
                  strokeOpacity="0.35"
                  strokeWidth="1.2"
                />
              ))}
            </svg>

            <div className="absolute inset-3 grid place-items-center rounded-[inherit]">
              <div className="text-center">
                <div className="mx-auto grid size-24 place-items-center rounded-full bg-chloro/15 text-chloro breathe">
                  <Sparkles className="size-10" />
                </div>
                <p className="mt-6 font-display text-2xl font-semibold text-sap">
                  Frame 8,420
                </p>
                <p className="mt-1 text-sm text-fern">captured this morning</p>
                <p className="mt-5 text-xs uppercase tracking-[0.22em] text-lichen">
                  growing · breathing · alive
                </p>
              </div>
            </div>
          </div>

          {/* orbiting cell badge */}
          <div className="float-slow absolute -bottom-5 -left-5 cell-surface rounded-cell px-4 py-3 text-sm">
            <p className="font-display font-semibold text-spore">Now developing</p>
            <p className="text-xs text-lichen">a slow film of light</p>
          </div>
        </motion.div>
      </div>

      <div className="mt-20 flex justify-center">
        <a
          href="#journal"
          className="flex flex-col items-center gap-2 text-xs uppercase tracking-[0.22em] text-lichen transition-colors hover:text-spore"
        >
          Scroll to read
          <ArrowDown className="size-4 animate-bounce" />
        </a>
      </div>
    </section>
  )
}

function Stat({ n, l }: { n: string; l: string }) {
  return (
    <div>
      <p className="font-display text-xl font-semibold text-sap">{n}</p>
      <p className="text-xs text-lichen">{l}</p>
    </div>
  )
}
