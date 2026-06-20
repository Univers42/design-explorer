import { useEffect, useState } from "react"
import { motion } from "motion/react"
import { ArrowUp, Sparkles, Cpu } from "lucide-react"
import { FadeUp } from "./FadeUp"
import { StreamingText } from "./StreamingText"
import { BoomerangVideoBg } from "./BoomerangVideoBg"
import { HERO_THREAD } from "@/data"

function TypingBubble() {
  return (
    <div className="bubble-ai inline-flex items-center gap-1.5 px-4 py-3">
      <span className="typing-dot" />
      <span className="typing-dot" />
      <span className="typing-dot" />
    </div>
  )
}

/**
 * Hero — AI-Native showpiece. The headline + copy live in a context card on the
 * left; the right is a live conversational surface (user msg → typing indicator
 * → streaming agent reply) floating over an ambient AI background video.
 */
export function Hero() {
  const [phase, setPhase] = useState<0 | 1 | 2 | 3>(0)

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) {
      setPhase(3)
      return
    }
    const t1 = setTimeout(() => setPhase(1), 700) // user msg
    const t2 = setTimeout(() => setPhase(2), 1500) // typing
    const t3 = setTimeout(() => setPhase(3), 2900) // streaming reply
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
    }
  }, [])

  return (
    <section id="main" className="relative min-h-svh overflow-hidden pt-28 pb-16 sm:pt-32">
      {/* ambient background video (boomerang capture, same-origin) */}
      <div className="absolute inset-0 z-0">
        <BoomerangVideoBg src="/agent.mp4" />
        <div className="absolute inset-0 bg-[--color-bg]/72" />
        <div className="ai-aurora absolute inset-0" />
        <div className="ai-grid absolute inset-0" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]">
        {/* left: statement */}
        <div className="context-card max-w-2xl p-7 sm:p-9">
          <FadeUp delay={0.05}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[--color-line-strong] bg-white/5 px-3 py-1.5">
              <span className="status-ring inline-block h-2 w-2 rounded-full bg-[--color-ok]" />
              <span className="mono-eyebrow">Agent online · v4 reasoning</span>
            </div>
          </FadeUp>

          <FadeUp as="h1" delay={0.1}>
            <h1 className="text-[clamp(2.4rem,5.4vw,4.4rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.03em] text-[--color-ink]">
              Scaling
              <br />
              faster using{" "}
              <span className="bg-gradient-to-r from-[--color-ai-2] to-[--color-ai] bg-clip-text text-transparent">
                AI
              </span>
            </h1>
          </FadeUp>

          <FadeUp as="p" delay={0.25}>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-[--color-muted]">
              We engineer custom automation flows and personalized AI products
              for ambitious modern businesses.
            </p>
          </FadeUp>

          <FadeUp delay={0.4}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#connect"
                onClick={(e) => {
                  e.preventDefault()
                  document.querySelector("#connect")?.scrollIntoView({ behavior: "smooth" })
                }}
                className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[--color-ai] px-7 py-3.5 font-mono text-[12px] font-medium uppercase tracking-[0.1em] text-white transition-transform hover:scale-[1.03] active:scale-95"
                style={{ boxShadow: "var(--shadow-ai)" }}
              >
                Book a call!
                <ArrowUp className="size-4 rotate-45 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#offering"
                onClick={(e) => {
                  e.preventDefault()
                  document.querySelector("#offering")?.scrollIntoView({ behavior: "smooth" })
                }}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[--color-line-strong] bg-white/5 px-7 py-3.5 font-mono text-[12px] font-medium uppercase tracking-[0.1em] text-[--color-ink] transition-colors hover:bg-white/10"
              >
                Our products
              </a>
            </div>
          </FadeUp>

          <FadeUp delay={0.55}>
            <div className="mt-9 flex items-center gap-4 font-mono text-[11px] tracking-[0.12em] text-[--color-faint]">
              <span>001 / 005</span>
              <span className="h-px flex-1 bg-[--color-line]" />
              <span className="uppercase">Automation · Agents · Copilots</span>
            </div>
          </FadeUp>
        </div>

        {/* right: live conversational surface */}
        <FadeUp delay={0.35} y={32}>
          <div className="ai-glass relative rounded-[22px] p-4 shadow-[var(--shadow-soft)]">
            {/* window chrome */}
            <div className="mb-4 flex items-center justify-between px-2 pt-1">
              <div className="flex items-center gap-2">
                <span className="grid h-6 w-6 place-items-center rounded-md bg-[--color-ai-soft] text-[--color-ai-2]">
                  <Cpu className="size-3.5" />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[--color-muted]">
                  cognitra · agent session
                </span>
              </div>
              <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[--color-ok]">
                <span className="h-1.5 w-1.5 rounded-full bg-[--color-ok]" /> live
              </span>
            </div>

            {/* thread */}
            <div className="flex min-h-[300px] flex-col gap-3 rounded-[16px] bg-[--color-bg]/55 p-4">
              {/* user message */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: phase >= 1 ? 1 : 0, y: phase >= 1 ? 0 : 12 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="flex justify-end"
              >
                <p className="bubble-user max-w-[80%] px-4 py-3 text-sm leading-relaxed">
                  {HERO_THREAD[0].text}
                </p>
              </motion.div>

              {/* typing → reply */}
              <div className="flex justify-start">
                {phase === 2 && <TypingBubble />}
                {phase >= 3 && (
                  <div className="bubble-ai max-w-[88%] px-4 py-3">
                    <div className="mb-1.5 flex items-center gap-1.5">
                      <Sparkles className="size-3 text-[--color-ai-2]" />
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[--color-faint]">
                        cognitra
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-[--color-ink]">
                      <StreamingText text={HERO_THREAD[1].text} speed={16} startDelay={120} />
                    </p>
                  </div>
                )}
              </div>

              {/* context chips appear after reply */}
              {phase >= 3 && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.6, duration: 0.5 }}
                  className="mt-1 flex flex-wrap gap-2"
                >
                  {["Map workflow", "Deploy agent", "Connect tools"].map((c) => (
                    <span
                      key={c}
                      className="rounded-full border border-[--color-line-strong] bg-white/5 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[--color-muted]"
                    >
                      {c}
                    </span>
                  ))}
                </motion.div>
              )}
            </div>

            {/* prompt input (sticky-bottom feel) */}
            <div className="mt-3 flex items-center gap-2 rounded-[14px] border border-[--color-line-strong] bg-[--color-surface-2] px-3 py-2.5">
              <span className="font-mono text-xs text-[--color-faint]">{">"}</span>
              <span className="flex-1 truncate text-sm text-[--color-faint]">
                Describe a workflow to automate…
              </span>
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-[--color-ai] text-white">
                <ArrowUp className="size-4" />
              </span>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
