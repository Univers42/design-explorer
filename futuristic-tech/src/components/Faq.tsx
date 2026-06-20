import { useState } from "react"
import { Plus } from "lucide-react"
import { FAQS } from "@/data"
import { FadeUp } from "./FadeUp"
import { cn } from "@/lib/utils"

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="spectrum" className="relative mx-auto max-w-3xl px-5 py-24 sm:px-8 lg:px-10">
      <FadeUp>
        <div className="mb-3 flex items-center gap-3">
          <span className="h-px w-10 bg-neon-pink shadow-[0_0_8px_rgba(255,46,151,0.8)]" />
          <span className="hud-label !text-neon-pink">04 // Signal log</span>
        </div>
        <h2 className="font-display text-3xl font-800 uppercase text-ink sm:text-4xl">
          Frequently <span className="neon-pink">decoded</span>
        </h2>
      </FadeUp>

      <div className="mt-10 space-y-3">
        {FAQS.map((f, i) => {
          const isOpen = open === i
          return (
            <FadeUp key={f.q} delay={i * 0.05}>
              <div
                className={cn(
                  "neon-panel overflow-hidden rounded-sm transition-colors",
                  isOpen && "neon-panel--pink",
                )}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
                >
                  <span className="font-mono text-sm font-600 uppercase tracking-wide text-ink">
                    {f.q}
                  </span>
                  <Plus
                    className={cn(
                      "h-5 w-5 shrink-0 transition-transform duration-300",
                      isOpen ? "rotate-45 text-neon-pink" : "text-neon-cyan",
                    )}
                  />
                </button>
                <div
                  className="grid transition-[grid-template-rows] duration-300 ease-out"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-ink-dim">{f.a}</p>
                  </div>
                </div>
              </div>
            </FadeUp>
          )
        })}
      </div>
    </section>
  )
}
