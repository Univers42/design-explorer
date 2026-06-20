import { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence } from "motion/react"
import { Mic, Sparkles, Volume2, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Waveform } from "@/components/Waveform"
import { cn } from "@/lib/utils"

type Phase = "listening" | "processing" | "speaking"

const SCRIPT = [
  "Make a seven slide pitch for an EV charging startup.",
  "Use our brand blue and add the traction numbers.",
  "Generate a diagram of the charging network.",
]

const phaseMeta: Record<Phase, { label: string; tone: "listening" | "voice" | "speaking" }> = {
  listening: { label: "Listening", tone: "listening" },
  processing: { label: "Thinking", tone: "voice" },
  speaking: { label: "Speaking", tone: "speaking" },
}

export function Hero() {
  const [phase, setPhase] = useState<Phase>("listening")
  const [scriptIdx, setScriptIdx] = useState(0)
  const [typed, setTyped] = useState("")
  const timers = useRef<number[]>([])

  // Drive the cinematic voice loop: type a command, "think", then "speak".
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const clearAll = () => {
      timers.current.forEach(clearTimeout)
      timers.current = []
    }
    const phrase = SCRIPT[scriptIdx]

    if (reduce) {
      setTyped(phrase)
      return
    }

    setPhase("listening")
    setTyped("")
    let i = 0
    const type = () => {
      i += 1
      setTyped(phrase.slice(0, i))
      if (i < phrase.length) {
        timers.current.push(window.setTimeout(type, 38))
      } else {
        timers.current.push(
          window.setTimeout(() => setPhase("processing"), 700)
        )
        timers.current.push(
          window.setTimeout(() => setPhase("speaking"), 2100)
        )
        timers.current.push(
          window.setTimeout(
            () => setScriptIdx((p) => (p + 1) % SCRIPT.length),
            4200
          )
        )
      }
    }
    timers.current.push(window.setTimeout(type, 500))
    return clearAll
  }, [scriptIdx])

  const meta = phaseMeta[phase]

  return (
    <section id="top" className="relative overflow-hidden px-4 pt-32 pb-20 md:pt-40 md:pb-28">
      {/* ambient floating voice motes */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-[12%] top-[22%] size-2 rounded-full bg-voice/40 blur-[1px]" />
        <div className="absolute right-[16%] top-[34%] size-3 rounded-full bg-listening/30 blur-[1px]" />
        <div className="absolute left-[24%] bottom-[18%] size-1.5 rounded-full bg-speaking/40" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        {/* left: copy */}
        <div className="text-center lg:text-left">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="ambient-card inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium text-secondary-foreground"
          >
            <span className="listening-pulse grid size-2.5 place-items-center rounded-full bg-listening" />
            Voice-first, fully multimodal
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="font-display mt-6 text-balance text-5xl font-bold leading-[0.98] tracking-tightest md:text-6xl lg:text-7xl"
          >
            Just say it.
            <br />
            <span className="text-gradient-voice">The deck builds itself.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground lg:mx-0"
          >
            Pro AI Deck listens to your voice, reads your files, and watches your
            visuals — then designs studio-grade slides while you talk.
            Hands-free, contextual, calm.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-9 flex flex-col items-center gap-3 sm:flex-row lg:justify-start"
          >
            <Button
              asChild
              size="lg"
              className="h-13 cursor-pointer rounded-full px-7 text-base"
            >
              <a href="#start">
                <Mic className="size-5" /> Start by talking
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-13 cursor-pointer rounded-full border-border bg-white/70 px-7 text-base"
            >
              <a href="#how">See how it works</a>
            </Button>
          </motion.div>

          <p className="mt-5 text-sm text-muted-foreground">
            No credit card · 3 free voice decks · works in your browser
          </p>
        </div>

        {/* right: the live voice console — the showpiece */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="ambient-card relative mx-auto w-full max-w-md rounded-[2.25rem] p-6 md:p-7"
        >
          {/* state chip */}
          <div className="flex items-center justify-between">
            <span
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium",
                phase === "speaking"
                  ? "bg-speaking/12 text-speaking"
                  : phase === "processing"
                    ? "bg-voice/12 text-voice"
                    : "bg-listening/12 text-listening"
              )}
            >
              <span
                className={cn(
                  "size-2 rounded-full",
                  phase === "speaking"
                    ? "bg-speaking speaking-dot"
                    : phase === "processing"
                      ? "bg-voice"
                      : "bg-listening"
                )}
              />
              {meta.label}
            </span>
            <span className="font-mono text-xs text-muted-foreground">
              EN · on-device
            </span>
          </div>

          {/* mic orb + waveform */}
          <div className="mt-6 flex flex-col items-center">
            <div
              className={cn(
                "voice-halo grid size-24 place-items-center rounded-full text-white transition-colors duration-500",
                phase === "speaking"
                  ? "bg-speaking"
                  : phase === "processing"
                    ? "bg-voice"
                    : "bg-primary"
              )}
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={phase}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.25 }}
                >
                  {phase === "speaking" ? (
                    <Volume2 className="size-9" />
                  ) : phase === "processing" ? (
                    <Sparkles className="size-9" />
                  ) : (
                    <Mic className="size-9" />
                  )}
                </motion.span>
              </AnimatePresence>
            </div>

            <Waveform
              active={phase !== "processing"}
              tone={meta.tone}
              height={48}
              bars={30}
              className="mt-5 w-full"
            />
          </div>

          {/* live transcript */}
          <div className="mt-5 min-h-[78px] rounded-2xl bg-secondary/70 p-4">
            <p className="font-mono text-[11px] uppercase tracking-wide text-muted-foreground">
              You said
            </p>
            <p className="mt-1.5 text-[15px] leading-snug text-foreground">
              {typed}
              {phase === "listening" && (
                <span className="ml-0.5 inline-block h-4 w-[2px] animate-pulse bg-listening align-middle" />
              )}
            </p>
          </div>

          {/* AI response card */}
          <AnimatePresence>
            {phase === "speaking" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35 }}
                className="mt-3 flex items-start gap-2.5 rounded-2xl border border-speaking/20 bg-speaking/[0.06] p-4"
              >
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-speaking text-white">
                  <Check className="size-3.5" />
                </span>
                <p className="text-[15px] leading-snug text-foreground">
                  Done — 7 slides drafted with your brand blue and a network
                  diagram on slide 4.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
