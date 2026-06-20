import * as React from "react"
import { motion } from "motion/react"
import { Award, Play } from "lucide-react"
import { useTypewriter, Cursor, Prompt } from "./terminal"

export function Hero() {
  const { out, done } = useTypewriter("terra init --map world --mode collab", 32, 500)

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pt-24 pb-16"
    >
      {/* subtle terminal grid backdrop */}
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-60" aria-hidden />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-green/[0.06] to-transparent"
        aria-hidden
      />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        {/* live command prompt */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="mb-8 w-full max-w-xl border border-green-dim bg-card/70 px-4 py-3 text-left"
        >
          <Prompt>
            <span className="text-foreground">{out}</span>
            {!done && <Cursor />}
          </Prompt>
        </motion.div>

        {/* status badge (Product Hunt, terminal-styled) */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.4 }}
          className="mb-8 inline-flex items-center gap-3 border border-amber bg-amber/10 px-4 py-2"
        >
          <Award className="size-4 text-amber" />
          <span className="text-[10px] uppercase tracking-[0.25em] text-amber/80">
            product_hunt
          </span>
          <span className="text-sm font-bold text-amber glow-amber">
            #1 product of the day
          </span>
        </motion.div>

        {/* heading */}
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.5 }}
          className="text-4xl font-bold leading-[1.08] sm:text-6xl md:text-7xl"
        >
          <span className="block text-green glow">the ultimate geo</span>
          <span className="mt-1 block">
            <span className="text-green glow">map </span>
            <span className="relative inline-block">
              <span className="text-amber glow-amber">builder</span>
              {/* dotted CLI "selection" box around the word */}
              <svg
                className="pointer-events-none absolute -inset-3 md:-inset-4"
                viewBox="0 0 200 95"
                preserveAspectRatio="none"
                aria-hidden
              >
                <path
                  d="M5 5 L195 5 L195 88 L5 72 Z"
                  fill="none"
                  stroke="#FFB000"
                  strokeWidth="1.2"
                  strokeDasharray="6 4"
                />
                {[
                  [5, 5],
                  [195, 5],
                  [5, 72],
                  [195, 88],
                ].map(([cx, cy], i) => (
                  <circle key={`c${i}`} cx={cx} cy={cy} r="3.5" fill="#FFB000" />
                ))}
                {[
                  [100, 5],
                  [100, 80],
                  [5, 38.5],
                  [195, 46.5],
                ].map(([cx, cy], i) => (
                  <circle key={`m${i}`} cx={cx} cy={cy} r="3" fill="#FFB000" />
                ))}
              </svg>
            </span>
          </span>
        </motion.h1>

        {/* subtext */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-8 max-w-lg text-sm leading-relaxed text-muted-foreground md:text-base"
        >
          <span className="text-green-dim"># </span>
          terra is how teams build maps and run spatial intelligence together.
          design, collaborate, share — all from one terminal.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-8 flex flex-col items-center gap-3 sm:flex-row"
        >
          <a
            href="#contact"
            className="group cursor-pointer border border-green bg-green px-8 py-4 text-sm font-bold text-primary-foreground shadow-[4px_4px_0_0_rgba(51,255,0,0.35)] transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0_0_rgba(51,255,0,0.35)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green"
          >
            [ run terra --free ]
          </a>
          <a
            href="#showcase"
            className="flex cursor-pointer items-center gap-2 border border-green-dim px-6 py-4 text-sm text-green transition-all hover:border-green hover:bg-green/10 focus-visible:outline focus-visible:outline-1 focus-visible:outline-green"
          >
            <Play className="size-4" /> ./watch_demo.sh
          </a>
        </motion.div>

        {/* video — framed as a terminal window */}
        <motion.figure
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="panel mt-14 w-full max-w-5xl overflow-hidden"
        >
          <figcaption className="flex items-center gap-2 border-b border-green-dim px-4 py-2 text-xs text-green-dim">
            <span className="flex gap-1.5" aria-hidden>
              <span className="h-2.5 w-2.5 border border-red" />
              <span className="h-2.5 w-2.5 border border-amber" />
              <span className="h-2.5 w-2.5 border border-green" />
            </span>
            <span className="ml-2">terra@geo: ~/render/world.tile — live</span>
            <span className="ml-auto hidden sm:inline">[ 60fps · 4096px ]</span>
          </figcaption>
          <video
            className="block w-full bg-background"
            src="/terra.mp4"
            poster=""
            muted
            autoPlay
            loop
            playsInline
            preload="metadata"
          />
        </motion.figure>
      </div>
    </section>
  )
}
