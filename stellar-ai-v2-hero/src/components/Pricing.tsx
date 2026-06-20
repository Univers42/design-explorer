import { Check } from "lucide-react"
import { PLANS } from "@/data"
import { Reveal } from "./Reveal"
import { cn } from "@/lib/utils"

function scrollTo(href: string) {
  const el = document.querySelector(href)
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
}

const ACCENT: Record<string, string> = {
  red: "bg-bau-red text-bau-paper",
  blue: "bg-bau-blue text-bau-paper",
  yellow: "bg-bau-yellow text-bau-ink",
}

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-24 px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-12 text-center">
          <span className="bau-chip">Pricing</span>
          <h2 className="mt-4 text-[clamp(2.2rem,6vw,4rem)]">
            Pay for <span className="bg-bau-yellow px-2">velocity.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-body text-bau-ink/75">
            No hidden tiers. No surprise gates. Pick a block, ship the work.
          </p>
        </Reveal>

        <div className="grid items-start gap-6 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <div
                className={cn(
                  "relative h-full border-[3px] border-bau-ink p-7 shadow-[6px_6px_0px_0px_#141414]",
                  p.featured ? "bg-bau-ink text-bau-paper lg:-mt-4 lg:pb-10" : "bg-bau-paper"
                )}
              >
                {p.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 border-[2px] border-bau-ink bg-bau-yellow px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-bau-ink">
                    Most popular
                  </span>
                )}
                <div
                  className={cn(
                    "mb-4 inline-flex border-[2px] border-bau-ink px-3 py-1 font-display text-sm font-extrabold uppercase",
                    ACCENT[p.color]
                  )}
                >
                  {p.name}
                </div>
                <div className="flex items-end gap-1">
                  <span className="font-display text-5xl font-extrabold">{p.price}</span>
                  <span
                    className={cn(
                      "mb-1.5 font-mono text-xs font-bold",
                      p.featured ? "text-bau-paper/70" : "text-bau-ink/60"
                    )}
                  >
                    {p.cadence}
                  </span>
                </div>
                <p
                  className={cn(
                    "mt-2 font-body text-sm",
                    p.featured ? "text-bau-paper/80" : "text-bau-ink/70"
                  )}
                >
                  {p.tagline}
                </p>

                <ul className="mt-6 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 font-body text-sm">
                      <span
                        className={cn(
                          "mt-0.5 flex size-5 shrink-0 items-center justify-center border-[2px] border-bau-ink",
                          p.featured ? "bg-bau-yellow text-bau-ink" : "bg-bau-ink text-bau-paper"
                        )}
                      >
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => scrollTo("#cta")}
                  className={cn(
                    "bau-btn bau-btn-square mt-7 w-full py-3.5 text-sm",
                    p.featured ? "bg-bau-red text-bau-paper" : "bg-bau-ink text-bau-paper"
                  )}
                >
                  {p.cta}
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
