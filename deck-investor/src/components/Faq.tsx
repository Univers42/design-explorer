import { useState } from "react"
import { Plus, Minus } from "lucide-react"
import { FAQ } from "@/data"
import { Eyebrow } from "./Shapes"
import { cn } from "@/lib/utils"

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section
      id="faq"
      className="border-b-2 border-ink bg-red py-20 text-cream sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col gap-5">
          <Eyebrow color="yellow" className="text-ink">
            Investor FAQ
          </Eyebrow>
          <h2 className="font-display text-[clamp(2.2rem,6vw,4.5rem)] font-black uppercase leading-[0.9] text-cream">
            The questions{" "}
            <span className="bg-yellow px-2 text-ink">we get asked</span>
          </h2>
        </div>

        <div className="border-2 border-ink bg-cream text-ink shadow-hard-lg">
          {FAQ.map((item, i) => {
            const isOpen = open === i
            return (
              <div
                key={i}
                className={cn(
                  "border-ink",
                  i < FAQ.length - 1 && "border-b-2"
                )}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className={cn(
                    "flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-7",
                    isOpen && "bg-yellow"
                  )}
                >
                  <span className="font-display text-lg font-black uppercase leading-tight sm:text-xl">
                    {item.q}
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center border-2 border-ink bg-cream">
                    {isOpen ? (
                      <Minus className="h-5 w-5" />
                    ) : (
                      <Plus className="h-5 w-5" />
                    )}
                  </span>
                </button>
                <div
                  className={cn(
                    "grid overflow-hidden transition-all duration-300 ease-out",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="border-t-2 border-ink px-5 py-5 font-body text-[15px] leading-relaxed text-ink/80 sm:px-7">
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
