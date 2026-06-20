import { useState } from "react"
import { motion } from "motion/react"
import { ArrowUp, Sparkles, Star, Paperclip, Mic, Search, Zap } from "lucide-react"
import { VideoBackground } from "./VideoBackground"
import { Button } from "@/components/ui/button"

const MAX_CHARS = 3000

export function Hero() {
  const [q, setQ] = useState("")
  const [sent, setSent] = useState(false)

  const submit = () => {
    if (!q.trim()) return
    setSent(true)
    window.setTimeout(() => setSent(false), 2600)
    setQ("")
  }

  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden">
      <VideoBackground src="/hero.mp4" />

      {/* Tint + readability scrim over the video */}
      <div className="absolute inset-0 bg-[var(--color-ink)]/55" />
      <div className="dotgrid absolute inset-0 opacity-[0.12]" />

      {/* Floating decorative blocks */}
      <span
        className="float-block pointer-events-none absolute left-[6%] top-[26%] hidden h-16 w-16 rounded-xl border-[3px] border-ink bg-[var(--color-neon)] shadow-[6px_6px_0_0_var(--color-ink)] md:block"
        style={{ ["--rot" as string]: "-12deg" }}
      />
      <span
        className="float-block pointer-events-none absolute right-[8%] top-[32%] hidden h-20 w-20 rounded-2xl border-[3px] border-ink bg-[var(--color-pink)] shadow-[6px_6px_0_0_var(--color-ink)] md:block"
        style={{ ["--rot" as string]: "10deg", animationDelay: "1.2s" }}
      />
      <span
        className="float-block pointer-events-none absolute bottom-[16%] left-[12%] hidden h-12 w-12 rounded-lg border-[3px] border-ink bg-[var(--color-sun)] shadow-[5px_5px_0_0_var(--color-ink)] lg:block"
        style={{ ["--rot" as string]: "6deg", animationDelay: "0.6s" }}
      />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-5xl flex-col items-center justify-center px-4 pb-16 pt-28 text-center sm:px-6">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-7 inline-flex items-center gap-2 rounded-full border-[3px] border-ink bg-white px-2 py-1 pr-4 text-sm shadow-[4px_4px_0_0_var(--color-ink)]"
        >
          <span className="inline-flex items-center gap-1 rounded-full bg-ink px-2.5 py-1 text-xs font-semibold text-white">
            <Star className="h-3.5 w-3.5 fill-[var(--color-sun)] text-[var(--color-sun)]" />
            New
          </span>
          <span className="font-medium text-ink">Discover what's possible</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.05 }}
          className="font-display max-w-4xl text-[clamp(3rem,9vw,6.5rem)] font-bold leading-[0.92] tracking-[-0.04em] text-white"
        >
          Transform{" "}
          <span className="relative inline-block">
            <span className="relative z-10 px-2 text-ink">Data</span>
            <span className="absolute inset-x-0 bottom-1 top-1 -z-0 -rotate-2 rounded-md bg-[var(--color-neon)]" />
          </span>{" "}
          Quickly
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="mt-7 max-w-2xl text-lg font-medium leading-relaxed tracking-tight text-white/85 sm:text-xl"
        >
          Upload your information and get powerful insights right away. Work smarter
          and achieve goals effortlessly.
        </motion.p>

        {/* Search / ask box */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-11 w-full max-w-2xl rounded-[22px] border-[3px] border-ink bg-ink/85 p-3 text-left shadow-[10px_10px_0_0_rgba(0,0,0,0.45)] backdrop-blur-md"
        >
          {/* Top row: credits + model */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-1 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="font-display text-xs font-medium text-white/80">60/450 credits</span>
              <button
                onClick={() => {
                  const el = document.querySelector("#pricing")
                  el?.scrollIntoView({ behavior: "smooth" })
                }}
                className="rounded-md border-2 border-ink bg-[var(--color-neon)] px-2 py-0.5 text-[11px] font-bold text-ink"
              >
                Upgrade
              </button>
            </div>
            <span className="font-display inline-flex items-center gap-1 text-xs font-medium text-white/70">
              <Sparkles className="h-3.5 w-3.5 text-[var(--color-cyan)]" />
              Powered by GPT-4o
            </span>
          </div>

          {/* Main input */}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              submit()
            }}
            className="flex items-center gap-2 rounded-xl border-[3px] border-ink bg-white p-2 shadow-[4px_4px_0_0_rgba(0,0,0,0.35)]"
          >
            <input
              value={q}
              onChange={(e) => setQ(e.target.value.slice(0, MAX_CHARS))}
              placeholder="Type question..."
              aria-label="Ask a question about your data"
              className="font-body min-w-0 flex-1 bg-transparent px-2 text-base text-ink placeholder:text-ink/50 focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Ask"
              disabled={!q.trim()}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full border-[3px] border-ink bg-ink text-white transition-transform hover:-translate-y-0.5 active:translate-y-0.5 disabled:opacity-40"
            >
              <ArrowUp className="h-5 w-5" strokeWidth={2.5} />
            </button>
          </form>

          {/* Bottom row */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-1 pt-2.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <Chip icon={Paperclip} label="Attach" />
              <Chip icon={Mic} label="Voice" />
              <Chip icon={Search} label="Prompts" />
            </div>
            <span className="font-display text-xs font-medium text-white/55">
              {q.length.toLocaleString()}/{MAX_CHARS.toLocaleString()}
            </span>
          </div>

          {sent && (
            <div className="mt-3 flex items-center gap-2 rounded-xl border-[3px] border-ink bg-[var(--color-neon)] px-3 py-2 text-sm font-bold text-ink">
              <Zap className="h-4 w-4" strokeWidth={2.5} />
              Crunching your data… answer incoming.
            </div>
          )}
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <Button
            size="lg"
            variant="default"
            onClick={() => document.querySelector("#features")?.scrollIntoView({ behavior: "smooth" })}
          >
            Explore features
          </Button>
          <Button
            size="lg"
            variant="paper"
            onClick={() => document.querySelector("#pricing")?.scrollIntoView({ behavior: "smooth" })}
          >
            See pricing
          </Button>
        </motion.div>
      </div>
    </section>
  )
}

function Chip({ icon: Icon, label }: { icon: typeof Paperclip; label: string }) {
  return (
    <button
      type="button"
      className="font-display inline-flex items-center gap-1.5 rounded-md border-2 border-ink bg-white/15 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-white/25"
    >
      <Icon className="h-3.5 w-3.5" />
      {label}
    </button>
  )
}
