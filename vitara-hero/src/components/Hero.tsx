import { useRef, useState } from "react"
import { Zap, Stethoscope, BarChart3, Send } from "lucide-react"
import { VideoBg } from "./VideoBg"
import { AnimatedText } from "./AnimatedText"

const QUICK_ACTIONS = [
  { label: "Start Wellness Check", icon: Zap },
  { label: "Chat with MedAI", icon: Stethoscope },
  { label: "View Insights", icon: BarChart3 },
]

export function Hero() {
  const [value, setValue] = useState("")
  const [sent, setSent] = useState(false)
  const taRef = useRef<HTMLTextAreaElement>(null)

  const handleSend = () => {
    if (!value.trim()) {
      taRef.current?.focus()
      return
    }
    setSent(true)
    setValue("")
    window.setTimeout(() => setSent(false), 2600)
  }

  return (
    <section id="home" className="relative min-h-[100svh] w-full overflow-hidden">
      {/* Cinematic looping video background */}
      <VideoBg />

      {/* Soft pastel veil so the muted-surface identity reads over the footage */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(238,241,246,0.78) 0%, rgba(238,241,246,0.42) 28%, rgba(238,241,246,0.20) 55%, rgba(238,241,246,0.55) 100%)",
        }}
      />
      {/* 32px gradient overlay at the bottom fading to dark (spec) */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-8"
        style={{ background: "linear-gradient(to bottom, rgba(43,53,52,0), #2B3534)" }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col items-center justify-center px-6 pt-28 pb-16 text-center md:px-12 lg:px-20">
        <span className="soft-raised-sm mb-7 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold tracking-wide text-ink-soft">
          <span className="size-2 rounded-full bg-soft-green" />
          Clinical wisdom, evolved with AI
        </span>

        <h1 className="max-w-4xl font-serif text-4xl font-bold leading-[1.02] text-ink md:text-6xl lg:text-7xl">
          <AnimatedText text="Smart Care Begins with Data + Insight" />
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-ink-soft md:text-xl">
          <AnimatedText
            text="Turn medical insights into personalized wellness plans."
            delayStart={0.7}
          />
        </p>

        {/* Interactive input box — soft-raised neumorphic card */}
        <div className="soft-raised mt-10 w-full max-w-xl rounded-3xl p-3.5 text-left">
          <label htmlFor="vitara-prompt" className="sr-only">
            Ask Vitara
          </label>
          <textarea
            id="vitara-prompt"
            ref={taRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Welcome to Vitara — your care intelligence hub!"
            className="soft-inset w-full resize-none rounded-2xl px-4 py-3.5 text-[15px] text-ink outline-none transition-soft placeholder:text-ink-mute"
            style={{ minHeight: 60 }}
            rows={2}
          />

          <div className="mt-3 flex items-center gap-3">
            {/* Quick action chips — horizontal scroll, hidden scrollbar, fade */}
            <div className="relative min-w-0 flex-1">
              <div className="scrollbar-hide flex gap-2 overflow-x-auto pr-8">
                {QUICK_ACTIONS.map(({ label, icon: Icon }) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setValue((v) => (v ? v : `${label}: `))}
                    className="soft-flat soft-press inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold text-ink-soft transition-soft hover:text-ink"
                  >
                    <Icon className="size-3.5 text-soft-blue" strokeWidth={2.25} />
                    {label}
                  </button>
                ))}
              </div>
              {/* right-side fade gradient */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-10"
                style={{
                  background:
                    "linear-gradient(to right, rgba(243,246,251,0), var(--color-surface-raised))",
                }}
              />
            </div>

            {/* Send */}
            <button
              type="button"
              onClick={handleSend}
              aria-label="Send"
              className="soft-raised-sm soft-press grid size-11 shrink-0 cursor-pointer place-items-center rounded-2xl text-primary-foreground transition-soft hover:brightness-110"
              style={{ background: "linear-gradient(145deg,#4f86c6,#3f6fae)" }}
            >
              <Send className="size-[18px]" strokeWidth={2.25} />
            </button>
          </div>

          {sent && (
            <p className="mt-3 flex items-center gap-1.5 px-1 text-sm font-medium text-soft-green">
              <span className="size-2 rounded-full bg-soft-green" />
              Sent to MedAI — your insight is on the way.
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
