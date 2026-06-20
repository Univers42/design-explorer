import { Check } from "lucide-react"
import { PLANS } from "@/data"
import { cn } from "@/lib/utils"
import { Reveal, SectionHead } from "./Reveal"

export function Pricing() {
  return (
    <section id="pricing" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHead
          kicker="terra plan list"
          title="pick your runtime"
          sub="Start free. Scale to planet-grade. Cancel with a single command."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.06}>
              <div
                className={cn(
                  "flex h-full flex-col border bg-background p-6",
                  p.featured
                    ? "border-amber shadow-[6px_6px_0_0_rgba(255,176,0,0.25)]"
                    : "border-green-dim"
                )}
              >
                {p.featured && (
                  <span className="mb-4 inline-block w-fit border border-amber bg-amber/10 px-2 py-1 text-[10px] uppercase tracking-widest text-amber">
                    ★ recommended
                  </span>
                )}
                <p className="text-xs text-amber/80">
                  <span className="text-green-dim">$ </span>
                  {p.cmd}
                </p>
                <h3 className="mt-2 text-xl font-bold text-green">{p.name}</h3>
                <div className="mt-3 flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-green glow">{p.price}</span>
                  <span className="text-sm text-muted-foreground">{p.period}</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{p.blurb}</p>

                <ul className="mt-6 flex-1 space-y-3 text-sm">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-foreground/90">
                      <Check className="mt-0.5 size-4 shrink-0 text-green" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={cn(
                    "mt-6 cursor-pointer border px-4 py-3 text-center text-sm font-bold transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
                    p.featured
                      ? "border-amber bg-amber text-accent-foreground hover:bg-green hover:border-green focus-visible:outline-amber"
                      : "border-green text-green hover:bg-green hover:text-primary-foreground focus-visible:outline-green"
                  )}
                >
                  {p.cta}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
