import { useState } from "react"
import { MousePointerClick, Send, Sparkles } from "lucide-react"
import { Reveal } from "@/components/Reveal"
import { cn } from "@/lib/utils"

/**
 * Showcase — an interactive demo panel. The user toggles a live "agent" that
 * shows a typing indicator then streams a result. Pure micro-interaction theatre.
 */
export function Showcase() {
  const [running, setRunning] = useState(false)
  const [done, setDone] = useState(false)
  const [toggles, setToggles] = useState({ auto: true, notify: false, slack: true })

  const run = () => {
    if (running) return
    setDone(false)
    setRunning(true)
    setTimeout(() => {
      setRunning(false)
      setDone(true)
    }, 1800)
  }

  return (
    <section id="showcase" className="bg-zinc-50 px-6 py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <span className="font-mono-label text-[11px] text-ai">For Teams</span>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            Feel every action land
          </h2>
          <p className="mt-4 max-w-md text-lg text-zinc-600">
            Toggle controls flip with a spring. Buttons ripple. The agent shows
            you it is thinking before it answers — so nothing ever feels frozen.
          </p>

          <div className="mt-7 space-y-3">
            {(
              [
                ["auto", "Auto-run on new events"],
                ["notify", "Email me a summary"],
                ["slack", "Post results to Slack"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setToggles((t) => ({ ...t, [key]: !t[key] }))}
                className="press flex w-full cursor-pointer items-center justify-between rounded-2xl border border-border bg-white px-4 py-3 text-left hover:border-zinc-300"
              >
                <span className="text-sm font-medium">{label}</span>
                <Switch on={toggles[key]} />
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="rounded-3xl border border-border bg-white p-6 shadow-[0_30px_70px_-45px_rgba(0,0,0,0.5)]">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="relative grid size-2.5 place-items-center">
                  <span className="pulse-ring absolute inset-0 rounded-full" />
                  <span className="size-2.5 rounded-full bg-success" />
                </span>
                <span className="text-sm font-medium">Stellar Agent</span>
              </div>
              <span className="font-mono-label text-[10px] text-zinc-400">
                live
              </span>
            </div>

            <div className="min-h-[150px] rounded-2xl bg-zinc-50 p-4">
              <div className="mb-3 flex justify-end">
                <span className="max-w-[80%] rounded-2xl rounded-br-sm bg-primary px-3.5 py-2 text-sm text-white">
                  Summarise today's support tickets
                </span>
              </div>
              <div className="flex justify-start">
                {running ? (
                  <span className="inline-flex items-center gap-1 rounded-2xl rounded-bl-sm bg-white px-4 py-3 shadow-sm">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="typing-dot size-1.5 rounded-full bg-ai"
                        style={{ animationDelay: `${i * 0.15}s` }}
                      />
                    ))}
                  </span>
                ) : done ? (
                  <span className="max-w-[85%] rounded-2xl rounded-bl-sm border border-ai/20 bg-ai/5 px-3.5 py-2.5 text-sm leading-relaxed">
                    <Sparkles className="mr-1 inline size-3.5 text-ai" />
                    42 tickets · 89% resolved. 3 escalations flagged, drafted
                    replies attached. Avg first response 4m.
                  </span>
                ) : (
                  <span className="rounded-2xl rounded-bl-sm bg-white px-3.5 py-2 text-sm text-zinc-400 shadow-sm">
                    Tap run to see the agent work
                  </span>
                )}
              </div>
            </div>

            <button
              onClick={run}
              disabled={running}
              className={cn(
                "press sheen mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-ai py-3 text-sm font-semibold text-white hover:bg-indigo-600 disabled:cursor-wait disabled:opacity-80"
              )}
            >
              {running ? (
                <>
                  <span className="spin size-4 rounded-full border-2 border-white/40 border-t-white" />
                  Working
                </>
              ) : (
                <>
                  {done ? <Send className="size-4" /> : <MousePointerClick className="size-4" />}
                  {done ? "Run again" : "Run agent"}
                </>
              )}
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Switch({ on }: { on: boolean }) {
  return (
    <span
      className={cn(
        "relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200",
        on ? "bg-ai" : "bg-zinc-300"
      )}
    >
      <span
        className={cn(
          "inline-block size-5 transform rounded-full bg-white shadow transition-transform duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
          on ? "translate-x-[22px]" : "translate-x-0.5"
        )}
      />
    </span>
  )
}
