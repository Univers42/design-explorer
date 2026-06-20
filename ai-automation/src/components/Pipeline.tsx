import { FadeUp } from "./FadeUp"
import { PIPELINE, STATS } from "@/data"

/**
 * Section 4 — "How it works" as an animated agent node-graph (trigger → context
 * → reason → act → verify) with flowing edges, then a stats strip.
 */
export function Pipeline() {
  return (
    <section id="case" className="relative border-t border-[--color-line] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="text-center">
          <FadeUp>
            <span className="mono-eyebrow">// how the agent runs</span>
          </FadeUp>
          <FadeUp delay={0.08}>
            <h2 className="mx-auto mt-4 max-w-2xl text-[clamp(1.9rem,3.4vw,3rem)] font-bold leading-[1.05] tracking-[-0.02em] text-[--color-ink]">
              One loop, fully autonomous
            </h2>
          </FadeUp>
        </div>

        {/* node graph */}
        <FadeUp delay={0.15}>
          <div className="relative mt-16 overflow-x-auto">
            <div className="mx-auto flex min-w-[640px] items-stretch justify-between gap-2">
              {PIPELINE.map((node, i) => (
                <div key={node.id} className="flex flex-1 items-center">
                  <div className="context-card relative flex-1 p-5 text-center">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[--color-ai-2]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-2 text-base font-semibold text-[--color-ink]">
                      {node.label}
                    </h3>
                    <p className="mt-1 text-xs text-[--color-muted]">{node.sub}</p>
                  </div>
                  {i < PIPELINE.length - 1 && (
                    <svg
                      className="mx-1 h-6 w-10 shrink-0 text-[--color-ai]"
                      viewBox="0 0 40 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <line
                        x1="0"
                        y1="12"
                        x2="40"
                        y2="12"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="edge-flow"
                      />
                      <path d="M32 6 L40 12 L32 18" stroke="currentColor" strokeWidth="2" fill="none" />
                    </svg>
                  )}
                </div>
              ))}
            </div>
          </div>
        </FadeUp>

        {/* stats strip */}
        <div className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[--color-line] bg-[--color-line] sm:grid-cols-4">
          {STATS.map((s, i) => (
            <FadeUp key={s.label} delay={0.05 + i * 0.06}>
              <div className="h-full bg-[--color-surface] p-7 text-center">
                <div className="bg-gradient-to-b from-[--color-ink] to-[--color-ai-2] bg-clip-text text-3xl font-extrabold tracking-[-0.02em] text-transparent sm:text-4xl">
                  {s.value}
                </div>
                <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[--color-muted]">
                  {s.label}
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
