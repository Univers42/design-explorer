import { Check } from "lucide-react"
import { PLANS } from "@/data"
import { cn } from "@/lib/utils"

export default function Pricing() {
  return (
    <section id="pricing" className="border-b border-ink">
      <div className="swiss-container py-16 md:py-24">
        <div className="swiss-grid items-end mb-12">
          <div className="col-span-12 md:col-span-8">
            <div className="mono-label text-signal mb-4">05 / Pricing</div>
            <h2 className="text-4xl md:text-6xl font-extrabold">
              Priced like a grid.
            </h2>
          </div>
          <div className="col-span-12 md:col-span-4 md:text-right">
            <p className="text-ink-2 leading-relaxed">
              The core is free and MIT. Pay only when you want the studio tools
              and a human on the other end.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-px border border-ink bg-ink lg:grid-cols-3">
          {PLANS.map((p) => (
            <div
              key={p.name}
              className={cn(
                "flex flex-col p-8",
                p.featured ? "bg-ink text-paper" : "bg-paper text-ink"
              )}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold tracking-tight">{p.name}</h3>
                {p.featured && (
                  <span className="mono-label bg-signal px-2 py-1 text-white">
                    Popular
                  </span>
                )}
              </div>
              <div className="mt-6 flex items-baseline gap-1">
                {p.price !== "Custom" && (
                  <span className="text-2xl font-bold align-top">$</span>
                )}
                <span className="text-5xl font-extrabold tracking-tighter">
                  {p.price}
                </span>
                <span
                  className={cn(
                    "mono-label",
                    p.featured ? "text-paper/60" : "text-ink-2"
                  )}
                >
                  {p.period}
                </span>
              </div>
              <div
                className={cn(
                  "mono-label mt-1",
                  p.featured ? "text-signal" : "text-signal"
                )}
              >
                {p.note}
              </div>

              <ul className="mt-8 space-y-3 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <Check
                      className={cn(
                        "mt-0.5 size-4 shrink-0",
                        p.featured ? "text-signal" : "text-signal"
                      )}
                    />
                    <span className={p.featured ? "text-paper/90" : "text-ink"}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={cn(
                  "mt-8 justify-center",
                  p.featured ? "btn-signal" : "btn-ink"
                )}
              >
                {p.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
