import { useState } from "react"
import { Plus } from "lucide-react"
import { cn } from "@/lib/utils"

const FAQS = [
  {
    q: "Do I need a headset to use NovaDesk?",
    a: "No. NovaDesk runs as a spatial layer on any screen — laptop, tablet or headset. The depth, gaze focus and floating panes work with a trackpad and pointer too; a headset just makes it feel even more present.",
  },
  {
    q: "What happens after I launch my account?",
    a: "We email a launch link to verify your address. Open it and your spatial desk is instantly provisioned — no setup wizard, no empty state. Your first room appears already arranged.",
  },
  {
    q: "Is my work private?",
    a: "Yes. Every pane is end-to-end encrypted and your rooms are private by default. We never train on your content, and you can export or delete everything at any time.",
  },
  {
    q: "Can my team share the same space?",
    a: "On Pro and Team plans you can open a shared spatial room. Teammates appear as live presence panes you can rearrange, and everyone sees changes the moment they happen.",
  },
  {
    q: "How do I cancel?",
    a: "From your desk settings, one tap. Paid plans stay active until the end of the billing period, and your data is yours to take with you.",
  },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="relative px-4 py-24 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Questions, <span className="text-spatial">answered</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Everything you need to know before you step in.
          </p>
        </div>

        <div className="mt-12 flex flex-col gap-3">
          {FAQS.map((item, i) => {
            const isOpen = open === i
            return (
              <div
                key={item.q}
                className={cn(
                  "spatial-window overflow-hidden rounded-3xl transition-all",
                  isOpen && "ring-1 ring-white/15"
                )}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
                >
                  <span className="text-base font-medium tracking-tight">
                    {item.q}
                  </span>
                  <span
                    className={cn(
                      "flex size-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-foreground transition-transform duration-300",
                      isOpen && "rotate-45 bg-[var(--accent-blue)] text-white"
                    )}
                  >
                    <Plus size={16} />
                  </span>
                </button>
                <div
                  className="grid transition-all duration-300 ease-out"
                  style={{
                    gridTemplateRows: isOpen ? "1fr" : "0fr",
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-sm leading-relaxed text-muted-foreground">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
