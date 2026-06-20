import { StreamingText } from "./StreamingText"
import { FadeUp } from "./FadeUp"

/** Section 2 — a full-width statement that streams in like an agent response. */
export function Statement() {
  return (
    <section className="relative overflow-hidden border-y border-[--color-line] py-28 sm:py-40">
      <div className="ai-aurora absolute inset-0 opacity-60" />
      <div className="ai-grid absolute inset-0" />
      <div className="relative mx-auto max-w-5xl px-5 text-center sm:px-8">
        <FadeUp>
          <span className="mono-eyebrow">// the thesis</span>
        </FadeUp>
        <h2 className="mt-7 text-[clamp(1.8rem,3.6vw,3.2rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-[--color-ink]">
          <StreamingText
            text="Software stopped being a tool and became a teammate. We build the agents that read your context, take action across your stack, and quietly do the work — so your people don't have to."
            speed={14}
          />
        </h2>
        <FadeUp delay={0.2}>
          <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-[--color-muted]">
            COGNITRA is an AI-native automation platform. No dashboards full of
            buttons — just a conversation, a plan, and agents that execute.
          </p>
        </FadeUp>
      </div>
    </section>
  )
}
