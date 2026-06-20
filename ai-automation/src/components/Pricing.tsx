import { Check } from "lucide-react"
import { FadeUp } from "./FadeUp"
import { PLANS } from "@/data"
import { cn } from "@/lib/utils"

export function Pricing() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="rates" className="relative border-t border-[--color-line] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-14 text-center">
          <FadeUp>
            <span className="mono-eyebrow">// rates</span>
          </FadeUp>
          <FadeUp delay={0.08}>
            <h2 className="mt-4 text-[clamp(1.9rem,3.4vw,3rem)] font-bold tracking-[-0.02em] text-[--color-ink]">
              Pay for outcomes, not seats
            </h2>
          </FadeUp>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <FadeUp key={p.name} delay={0.05 + i * 0.08}>
              <div
                className={cn(
                  "context-card relative flex h-full flex-col p-7",
                  p.featured && "border-l-[--color-ai]"
                )}
                style={p.featured ? { boxShadow: "var(--shadow-ai)" } : undefined}
              >
                {p.featured && (
                  <span className="absolute -top-3 left-7 rounded-full bg-[--color-ai] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white">
                    Most chosen
                  </span>
                )}
                <h3 className="font-mono text-sm uppercase tracking-[0.16em] text-[--color-muted]">
                  {p.name}
                </h3>
                <div className="mt-4 flex items-baseline gap-1.5">
                  <span className="text-4xl font-extrabold tracking-[-0.02em] text-[--color-ink]">
                    {p.price}
                  </span>
                  <span className="text-sm text-[--color-faint]">{p.cadence}</span>
                </div>
                <p className="mt-3 text-sm text-[--color-muted]">{p.blurb}</p>

                <ul className="mt-6 flex flex-1 flex-col gap-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-[--color-ink]">
                      <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[--color-ai-soft] text-[--color-ai-2]">
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => go("#connect")}
                  className={cn(
                    "mt-7 cursor-pointer rounded-full px-6 py-3 font-mono text-[12px] font-medium uppercase tracking-[0.1em] transition-all",
                    p.featured
                      ? "bg-[--color-ai] text-white hover:scale-[1.02] active:scale-95"
                      : "border border-[--color-line-strong] bg-white/5 text-[--color-ink] hover:bg-white/10"
                  )}
                >
                  {p.cta}
                </button>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
