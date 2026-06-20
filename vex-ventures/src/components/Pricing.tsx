import { Check } from "lucide-react"
import { PLANS } from "@/data"
import { Reveal } from "./Reveal"

function scrollTo(href: string) {
  const el = document.querySelector(href)
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
}

const accentMap = {
  kraft: { shadow: "shadow-kraft", chip: "bg-kraft text-marker", rot: "rot-1" },
  marker: { shadow: "shadow-marker", chip: "bg-marker text-paper", rot: "rot-2" },
  red: { shadow: "shadow-red", chip: "bg-redink text-paper", rot: "rot-3" },
}

export function Pricing() {
  return (
    <section id="advisory" className="relative scroll-mt-20 px-6 py-20 md:px-12 lg:px-16 lg:py-28">
      <Reveal className="mb-14 max-w-2xl">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-kraft-deep">
          Work with us
        </span>
        <h2 className="font-hand mt-3 text-4xl font-bold leading-[1.05] text-marker md:text-5xl lg:text-6xl">
          Three ways in. <span className="highlight">No fine print.</span>
        </h2>
      </Reveal>

      <div className="grid items-stretch gap-8 lg:grid-cols-3">
        {PLANS.map((plan, i) => {
          const a = accentMap[plan.accent]
          return (
            <Reveal key={plan.name} delay={i * 0.08} className="h-full">
              <div
                className={`ink-box ${a.shadow} ${
                  plan.featured ? "rot-2 bg-paper-2 lg:-translate-y-3" : a.rot + " bg-paper"
                } relative flex h-full flex-col p-7 transition-transform hover:-translate-y-1 hover:rotate-0`}
              >
                {plan.featured && (
                  <span className="tape rot-3 -left-3 -top-4" aria-hidden />
                )}
                <div className="flex items-center justify-between">
                  <h3 className="font-hand text-2xl font-bold text-marker">{plan.name}</h3>
                  {plan.featured && (
                    <span className="rotate-3 bg-redink px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-paper">
                      most picked
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm text-pencil">{plan.blurb}</p>
                <div className="mt-5 border-y-2 border-dashed border-marker py-4">
                  <div className="font-hand text-4xl font-bold text-marker">{plan.price}</div>
                  <div className="font-mono text-xs uppercase tracking-widest text-kraft-deep">
                    {plan.cadence}
                  </div>
                </div>
                <ul className="mt-5 flex-1 space-y-3">
                  {plan.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2 text-[15px] text-marker">
                      <Check className="mt-0.5 size-4 shrink-0 text-redink" strokeWidth={3} />
                      {perk}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => scrollTo("#contact")}
                  className={`mt-7 cursor-pointer rounded-lg border-2 border-marker px-4 py-3 font-mono text-sm font-bold transition-transform hover:-translate-y-0.5 ${a.chip}`}
                >
                  Start a Chat
                </button>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
