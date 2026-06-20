import { useEffect, useRef, useState } from "react"
import { useInView } from "motion/react"
import { RotateCw, CornerDownLeft, Sparkles } from "lucide-react"
import { CONVERSATION } from "@/data"
import { FadeUp } from "@/components/FadeUp"
import { cn } from "@/lib/utils"

type Msg = (typeof CONVERSATION)[number]

const reduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches

/** Streams an AI message's text character-by-character. */
function StreamText({ text, onDone }: { text: string; onDone: () => void }) {
  const [shown, setShown] = useState(reduced() ? text : "")
  useEffect(() => {
    if (reduced()) {
      onDone()
      return
    }
    let i = 0
    const id = window.setInterval(() => {
      i += 2
      setShown(text.slice(0, i))
      if (i >= text.length) {
        window.clearInterval(id)
        onDone()
      }
    }, 18)
    return () => window.clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text])
  const streaming = shown.length < text.length
  return <span className={cn(streaming && "cc-caret")}>{shown}</span>
}

function Bubble({ msg, onComplete }: { msg: Msg; onComplete: () => void }) {
  const [streamed, setStreamed] = useState(msg.role === "user")
  const isUser = msg.role === "user"

  useEffect(() => {
    if (isUser) {
      const t = window.setTimeout(onComplete, reduced() ? 0 : 520)
      return () => window.clearTimeout(t)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div className={cn("flex w-full", isUser ? "justify-end" : "justify-start")}>
      <div className={cn("max-w-[88%] sm:max-w-[78%]", isUser && "text-right")}>
        <div className="mb-1 flex items-center gap-1.5 font-[var(--font-mono)] text-[10px] uppercase tracking-[0.16em] text-[var(--color-ink-mute)]">
          {isUser ? (
            <span className="ml-auto">you</span>
          ) : (
            <>
              <Sparkles className="size-3 text-[var(--color-ai-soft)]" />
              <span>codercrest</span>
            </>
          )}
        </div>
        <div
          className={cn(
            "rounded-2xl px-4 py-3 text-left text-sm leading-relaxed",
            isUser
              ? "rounded-br-md bg-[var(--color-ai)]/18 text-[var(--color-ink)] ring-1 ring-[var(--color-ai)]/30"
              : "rounded-bl-md bg-[var(--color-surface-2)] text-[var(--color-ink-dim)] ring-1 ring-[var(--color-line)]"
          )}
        >
          {isUser ? (
            msg.text
          ) : (
            <StreamText
              text={msg.text}
              onDone={() => {
                setStreamed(true)
                if (!msg.card) onComplete()
              }}
            />
          )}

          {/* context card streams in after the text finishes */}
          {!isUser && msg.card && streamed && (
            <div className="mt-3 cc-card cc-card-accent overflow-hidden rounded-xl p-3 text-[var(--color-ink)]">
              <div className="font-[var(--font-mono)] text-[11px] uppercase tracking-[0.12em] text-[var(--color-ai-soft)]">
                {msg.card.title}
              </div>
              <dl className="mt-2 space-y-1.5">
                {msg.card.rows.map((r) => (
                  <div key={r.k} className="flex items-start justify-between gap-3 text-xs">
                    <dt className="shrink-0 text-[var(--color-ink-mute)]">{r.k}</dt>
                    <dd className="text-right text-[var(--color-ink-dim)]">{r.v}</dd>
                  </div>
                ))}
              </dl>
              <CardDone onComplete={onComplete} />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function CardDone({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const t = window.setTimeout(onComplete, reduced() ? 0 : 600)
    return () => window.clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return null
}

function Typing() {
  return (
    <div className="flex justify-start">
      <div className="rounded-2xl rounded-bl-md bg-[var(--color-surface-2)] px-4 py-3.5 ring-1 ring-[var(--color-line)]">
        <span className="cc-typing" aria-label="CoderCrest is thinking">
          <span /><span /><span />
        </span>
      </div>
    </div>
  )
}

export function Console() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-120px" })
  const [count, setCount] = useState(0) // messages revealed
  const [run, setRun] = useState(0) // replay key
  const started = useRef(false)

  useEffect(() => {
    if (inView && !started.current) {
      started.current = true
      setCount(1)
    }
  }, [inView])

  const advance = () =>
    setCount((c) => Math.min(c + 1, CONVERSATION.length))

  const replay = () => {
    setCount(0)
    setRun((r) => r + 1)
    window.setTimeout(() => setCount(1), 60)
  }

  // Show the typing bubble while the just-revealed user message waits for the
  // next (AI) message to be appended.
  const showTyping =
    count > 0 &&
    count < CONVERSATION.length &&
    CONVERSATION[count - 1]?.role === "user" &&
    CONVERSATION[count]?.role === "ai"

  return (
    <section id="console" className="relative z-10 mx-auto max-w-6xl px-4 py-24 md:py-32">
      <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <FadeUp>
          <span className="font-[var(--font-mono)] text-xs uppercase tracking-[0.22em] text-[var(--color-ai-soft)]">
            // live console
          </span>
          <h2 className="mt-4 font-[var(--font-display)] text-3xl font-semibold tracking-tight text-[var(--color-ink)] md:text-5xl">
            Talk to your{" "}
            <span className="cc-grad-ai">talent graph</span>
          </h2>
          <p className="mt-4 max-w-md text-[var(--color-ink-dim)]">
            No dashboards to learn. Ask CoderCrest a question and watch it reason
            in the open — streaming answers, context cards, and an agentic plan
            you can act on.
          </p>
          <ul className="mt-6 space-y-3">
            {[
              "Streaming, explainable answers",
              "Structured context cards, not walls of text",
              "From insight to action in one thread",
            ].map((t) => (
              <li key={t} className="flex items-center gap-3 text-sm text-[var(--color-ink-dim)]">
                <span className="cc-live" />
                {t}
              </li>
            ))}
          </ul>
          <button
            onClick={replay}
            className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[var(--color-line)] bg-[var(--color-surface)] px-4 py-2 text-sm text-[var(--color-ink-dim)] transition-colors hover:border-[var(--color-ai)]/40 hover:text-[var(--color-ink)]"
          >
            <RotateCw className="size-4" />
            Replay conversation
          </button>
        </FadeUp>

        <FadeUp delay={0.1}>
          <div ref={ref} className="cc-card overflow-hidden">
            {/* console chrome */}
            <div className="flex items-center justify-between border-b border-[var(--color-line)] px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-[#ef4444]/70" />
                <span className="size-2.5 rounded-full bg-[#f59e0b]/70" />
                <span className="size-2.5 rounded-full bg-[var(--color-ok)]/70" />
              </div>
              <span className="font-[var(--font-mono)] text-[11px] text-[var(--color-ink-mute)]">
                codercrest · thread #4f2a
              </span>
              <span className="flex items-center gap-1.5 font-[var(--font-mono)] text-[11px] text-[var(--color-ok-soft)]">
                <span className="cc-live" /> live
              </span>
            </div>

            {/* messages */}
            <div
              key={run}
              className="flex min-h-[420px] flex-col gap-5 px-4 py-6"
            >
              {CONVERSATION.slice(0, count).map((m, i) => (
                <Bubble
                  key={`${run}-${i}`}
                  msg={m}
                  onComplete={i === count - 1 ? advance : () => {}}
                />
              ))}
              {showTyping && <Typing />}
            </div>

            {/* input bar (sticky-feeling, always visible) */}
            <div className="border-t border-[var(--color-line)] p-3">
              <div className="flex items-center gap-2 rounded-xl bg-[var(--color-surface-2)] px-3 py-2 ring-1 ring-[var(--color-line)] focus-within:ring-[var(--color-ai)]/50">
                <Sparkles className="size-4 shrink-0 text-[var(--color-ai-soft)]" />
                <input
                  readOnly
                  value={
                    count >= CONVERSATION.length
                      ? "Ask anything about your team…"
                      : "CoderCrest is responding…"
                  }
                  aria-label="Console input (demo)"
                  className="w-full cursor-default bg-transparent text-sm text-[var(--color-ink-dim)] outline-none placeholder:text-[var(--color-ink-mute)]"
                />
                <kbd className="hidden items-center gap-1 rounded-md border border-[var(--color-line)] px-1.5 py-0.5 font-[var(--font-mono)] text-[10px] text-[var(--color-ink-mute)] sm:flex">
                  <CornerDownLeft className="size-3" /> send
                </kbd>
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
