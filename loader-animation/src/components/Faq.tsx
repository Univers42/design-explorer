import { useState } from "react"
import { Plus } from "lucide-react"
import { Reveal } from "./Reveal"
import { cn } from "@/lib/utils"

const QA = [
  {
    q: "Will the loaders slow my app down?",
    a: "No. The whole runtime is under 4kb gzipped and every texture is pure CSS and inline SVG — there are no image assets to download. Animations are GPU-accelerated transforms.",
  },
  {
    q: "Do they work with React 19?",
    a: "Yes. LoomKit is tested against React 18 and 19, including the new use() and concurrent features. It works in Vite, Next.js, Remix and plain CRA setups.",
  },
  {
    q: "Can I change the materials?",
    a: "Absolutely. Every surface is driven by CSS variables. Swap the brass for chrome, the walnut for slate, or pipe in your own brand palette in a single override block.",
  },
  {
    q: "Is it accessible?",
    a: "Each loader respects prefers-reduced-motion, exposes progress to assistive tech via aria-valuenow, and never traps keyboard focus during the boot sequence.",
  },
  {
    q: "What does the license allow?",
    a: "The free tier is MIT. Paid tiers add commercial use across unlimited projects, white-label rights on Workshop, and lifetime updates.",
  },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="px-3 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-3xl">
        <Reveal>
          <div className="mb-10 text-center">
            <span className="brushed inset-well mb-4 inline-block rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-leather-dark">
              Questions
            </span>
            <h2 className="emboss-brass font-serif text-4xl italic text-brass-light md:text-6xl">
              Before you wind it up
            </h2>
          </div>
        </Reveal>

        <div className="flex flex-col gap-3">
          {QA.map((item, i) => {
            const isOpen = open === i
            return (
              <Reveal key={item.q} delay={i * 0.05}>
                <div className="leather grain raise stitch overflow-hidden rounded-tactile">
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="tactile flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="font-serif text-lg italic text-brass-light md:text-xl">
                      {item.q}
                    </span>
                    <span
                      className={cn(
                        "brass bevel-brass flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-walnut transition-transform duration-300",
                        isOpen && "rotate-45"
                      )}
                    >
                      <Plus className="size-4" />
                    </span>
                  </button>
                  <div
                    className={cn(
                      "grid transition-all duration-300 ease-out",
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-6 text-sm leading-relaxed text-parchment/80">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
