import { Check } from "lucide-react"
import { PRICING } from "@/data"
import { cn } from "@/lib/utils"
import { Reveal } from "./Reveal"
import { SectionHead } from "./SectionHead"

export function Pricing() {
  const go = () =>
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="pricing" className="bg-white">
      <div className="mx-auto max-w-[1320px] px-5 py-20 md:px-8 md:py-28">
        <SectionHead index="04" kicker="Engagements">
          Clear scope,
          <br />
          clear price.
        </SectionHead>

        <div className="mt-14 grid grid-cols-1 border-l border-t border-black md:grid-cols-3">
          {PRICING.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.07}>
              <div
                className={cn(
                  "flex h-full flex-col border-b border-r border-black p-7 md:p-9",
                  p.featured ? "bg-black text-white" : "bg-white"
                )}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-2xl font-bold tracking-tight">
                    {p.name}
                  </h3>
                  {p.featured && (
                    <span className="mono-label border border-white px-2 py-1">
                      Most Picked
                    </span>
                  )}
                </div>

                <div className="mt-6 flex items-baseline gap-2">
                  <span className="font-display text-5xl font-black">{p.price}</span>
                  <span
                    className={cn(
                      "mono-label",
                      p.featured ? "text-white/60" : "text-neutral-400"
                    )}
                  >
                    {p.cadence}
                  </span>
                </div>

                <p
                  className={cn(
                    "mt-4 font-body text-base leading-relaxed",
                    p.featured ? "text-white/70" : "text-neutral-600"
                  )}
                >
                  {p.desc}
                </p>

                <ul className="mt-7 flex flex-1 flex-col gap-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 font-body text-sm">
                      <Check className="size-4 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={go}
                  className={cn(
                    "mono-label mt-8 w-full px-5 py-4 transition-none",
                    p.featured
                      ? "bg-white text-black hover:bg-black hover:text-white border border-white"
                      : "bg-black text-white hover:bg-white hover:text-black border border-black"
                  )}
                >
                  Choose {p.name}
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
