import { Check } from "lucide-react"
import { PRICING } from "@/data"
import { Reveal } from "./Reveal"
import { cn } from "@/lib/utils"

export function Pricing() {
  const go = () =>
    document.querySelector("#book")?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="pricing" className="border-b-[5px] border-ink">
      <div className="mx-auto max-w-[1320px] px-4 py-16 sm:px-6 lg:py-24">
        <Reveal>
          <div className="text-center">
            <h2 className="font-display text-5xl leading-[0.9] sm:text-6xl lg:text-7xl">
              ONE PRICE.
              <br />
              <span className="text-stroke">NO ASTERISKS.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-md font-sans text-ink-soft">
              The number you see is the number you pay. Pick a lane and start
              moving cargo today.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {PRICING.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.06} className="h-full">
              <div
                className={cn(
                  "flex h-full flex-col border-[3px] border-ink shadow-brutal",
                  p.featured
                    ? "bg-acid shadow-brutal-lg lg:-translate-y-3"
                    : "bg-white"
                )}
              >
                <div className="border-b-[3px] border-ink px-6 py-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-3xl">{p.name}</h3>
                    {p.featured && (
                      <span className="border-[3px] border-ink bg-ink px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-acid">
                        Most hauled
                      </span>
                    )}
                  </div>
                  <p className="mt-1 font-sans text-sm text-ink-soft">
                    {p.blurb}
                  </p>
                  <p className="mt-4 font-display text-5xl leading-none">
                    {p.price}
                    <span className="font-mono text-base font-bold lowercase text-ink-soft">
                      {p.unit}
                    </span>
                  </p>
                </div>

                <ul className="flex-1 space-y-3 px-6 py-6">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center border-[2px] border-ink bg-white">
                        <Check className="h-3 w-3" strokeWidth={4} />
                      </span>
                      <span className="font-sans text-sm font-medium">{f}</span>
                    </li>
                  ))}
                </ul>

                <div className="px-6 pb-6">
                  <button
                    onClick={go}
                    className={cn(
                      "press w-full cursor-pointer border-[3px] border-ink px-4 py-3 font-display text-base uppercase shadow-brutal-sm",
                      p.featured ? "bg-ink text-acid" : "bg-red text-white"
                    )}
                  >
                    {p.cta}
                  </button>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
