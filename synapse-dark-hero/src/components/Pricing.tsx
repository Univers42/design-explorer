import { Check } from "lucide-react"
import { FadeUp } from "./FadeUp"
import { cn } from "@/lib/utils"
import { pricing } from "@/data"

export function Pricing() {
  const go = () =>
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="pricing" className="relative overflow-hidden py-24 sm:py-32" >
      <div className="vapor-blob right-0 top-20 h-72 w-72 bg-vapor-pink/25" />
      <div className="mx-auto max-w-7xl px-4">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-vapor-cyan neon-cyan">
            // Pricing
          </p>
          <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Pick your <span className="neon-pink">frequency</span>
          </h2>
          <p className="mt-4 text-[#c8badf]">
            Start free, scale to the cosmos. No hidden cassette fees.
          </p>
        </FadeUp>

        <div className="mt-16 grid items-start gap-6 lg:grid-cols-3">
          {pricing.map((p, i) => (
            <FadeUp key={p.name} delay={i * 0.08}>
              <div
                className={cn(
                  "vapor-card relative h-full rounded-2xl p-7 transition-all duration-300",
                  p.highlight &&
                    "neon-ring lg:-translate-y-3 lg:scale-[1.03] border-vapor-cyan/60"
                )}
              >
                {p.highlight && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-vapor-pink to-vapor-cyan px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-vapor-ink">
                    Most Popular
                  </span>
                )}
                <h3 className="font-display text-xl font-bold text-white">
                  {p.name}
                </h3>
                <p className="mt-1 text-sm text-[#b9a8e0]">{p.blurb}</p>
                <div className="mt-5 flex items-end gap-1">
                  <span className="font-display text-4xl font-extrabold vapor-chrome">
                    {p.price}
                  </span>
                  <span className="mb-1 font-mono text-xs text-muted-foreground">
                    {p.period}
                  </span>
                </div>

                <ul className="mt-6 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-[#d8c8ff]">
                      <Check className="mt-0.5 size-4 shrink-0 text-vapor-mint" />
                      {f}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={go}
                  className={cn(
                    "mt-7 w-full cursor-pointer rounded-full px-5 py-3 font-mono text-sm font-bold uppercase tracking-wider transition-all",
                    p.highlight
                      ? "bg-gradient-to-r from-vapor-pink to-vapor-cyan text-vapor-ink hover:scale-[1.02]"
                      : "vapor-glass text-white hover:border-vapor-cyan hover:text-vapor-cyan"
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
