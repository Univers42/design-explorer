import { Check } from "lucide-react"
import { FadeUp } from "./FadeUp"
import { plans } from "@/data"
import { cn } from "@/lib/utils"

export function Pricing() {
  return (
    <section id="pricing" className="relative overflow-hidden bg-ink-2 py-24 sm:py-32">
      <div className="dt-grid absolute inset-0 opacity-25" />
      <div className="relative mx-auto max-w-7xl px-6">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.35em] text-chan-g">
            // pricing
          </span>
          <h2 className="mt-4 font-display text-4xl leading-tight text-white sm:text-6xl">
            Pay for <span className="rgb-split">output</span>, not seats
          </h2>
          <p className="mt-5 text-lg text-white/60">
            Start free. Scale when you ship. Cancel any time — your exported code
            is always yours.
          </p>
        </FadeUp>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {plans.map((p, i) => (
            <FadeUp key={p.name} delay={i * 0.08}>
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-3xl border p-8 transition-transform duration-300 hover:-translate-y-1",
                  p.featured
                    ? "rgb-box border-cyan/40 bg-black"
                    : "border-white/10 bg-black/60"
                )}
              >
                {p.featured && (
                  <span className="absolute -top-3 left-8 rounded-full bg-gradient-to-r from-chan-r to-chan-b px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-white">
                    Most popular
                  </span>
                )}
                <h3 className="font-mono text-sm uppercase tracking-[0.25em] text-white/70">
                  {p.name}
                </h3>
                <div className="mt-4 flex items-end gap-1">
                  <span
                    className={cn(
                      "font-display text-5xl text-white",
                      p.featured && "rgb-split"
                    )}
                  >
                    {p.price}
                  </span>
                  <span className="mb-1 text-sm text-white/50">{p.cadence}</span>
                </div>
                <p className="mt-3 text-sm text-white/55">{p.blurb}</p>

                <ul className="mt-6 flex-1 space-y-3">
                  {p.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3 text-sm text-white/75">
                      <Check className="mt-0.5 size-4 shrink-0 text-chan-g" />
                      {feat}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={cn(
                    "mt-8 inline-flex cursor-pointer items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-all",
                    p.featured
                      ? "bg-white text-black hover:scale-105 hover:shadow-[0_0_24px_rgba(0,229,255,0.4)]"
                      : "rgb-frame text-white hover:text-cyan"
                  )}
                >
                  {p.cta}
                </a>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
