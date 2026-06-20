import { Check } from "lucide-react"
import { Reveal } from "./Reveal"
import { SplitText } from "./SplitText"
import { PRICING } from "@/data"
import { cn } from "@/lib/utils"

export function Pricing() {
  const go = () =>
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="pricing" className="relative border-t border-line bg-ink-2 py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="max-w-2xl">
          <span className="kicker text-accent">Engagements</span>
          <h2 className="section-title mt-4">
            <SplitText text="PRICING" className="text-fill-kinetic" />
          </h2>
          <Reveal>
            <p className="mt-5 font-body text-paper-dim">
              Three ways to put type in motion. No hidden line items — just clear scope.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {PRICING.map((p, i) => (
            <Reveal
              key={p.name}
              delay={i * 80}
              className={cn(
                "flex flex-col border-2 p-8 transition-transform hover:-translate-y-1",
                p.accent
                  ? "border-accent bg-ink"
                  : "border-line bg-ink"
              )}
            >
              {p.accent && (
                <span className="mb-4 inline-flex w-fit border border-accent bg-accent px-3 py-1 font-mono text-[0.6rem] font-bold uppercase tracking-[0.2em] text-ink">
                  Most chosen
                </span>
              )}
              <h3 className="font-display text-2xl font-bold uppercase tracking-tight">{p.name}</h3>
              <p className="mt-2 font-body text-sm text-paper-dim">{p.tagline}</p>
              <div className="mt-6 flex items-end gap-2">
                <span className={cn("font-display text-5xl font-bold leading-none", p.accent && "text-accent")}>
                  {p.price}
                </span>
                <span className="mb-1 font-mono text-xs text-paper-dim">{p.cadence}</span>
              </div>
              <ul className="mt-7 flex flex-1 flex-col gap-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 font-body text-sm text-paper/85">
                    <Check size={16} className="mt-0.5 shrink-0 text-accent" />
                    {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={go}
                className={cn(
                  "mt-8 cursor-pointer border-2 px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] transition-transform hover:-translate-y-0.5",
                  p.accent
                    ? "border-paper bg-accent text-ink"
                    : "border-paper bg-transparent text-paper hover:bg-paper hover:text-ink"
                )}
              >
                {p.price === "Let's talk" ? "Book a call" : "Get started"}
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
