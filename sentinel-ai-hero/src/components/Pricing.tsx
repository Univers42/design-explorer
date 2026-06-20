import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PRICING } from "@/data"
import { cn } from "@/lib/utils"

function go(href: string) {
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
}

export function Pricing() {
  return (
    <section id="pricing" className="mx-auto max-w-7xl px-6 py-24 lg:px-16">
      <div className="mb-14 max-w-2xl">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-primary">
          // Pricing
        </span>
        <h2 className="mt-4 text-3xl font-bold uppercase tracking-tight text-foreground md:text-5xl">
          Coverage that{" "}
          <span className="rgb-split text-foreground">scales</span> with you.
        </h2>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {PRICING.map((p) => (
          <div
            key={p.name}
            className={cn(
              "relative flex flex-col border bg-card p-8 transition-colors",
              p.featured
                ? "border-primary shadow-[0_0_40px_-12px_var(--primary)]"
                : "border-border hover:border-muted-foreground/40"
            )}
          >
            {p.featured && (
              <span className="absolute -top-3 left-8 rgb-split bg-primary px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-primary-foreground">
                Most deployed
              </span>
            )}
            <h3 className="font-mono text-sm uppercase tracking-widest text-muted-foreground">
              {p.name}
            </h3>
            <div className="mt-4 flex items-baseline gap-1">
              <span
                className={cn(
                  "text-4xl font-bold",
                  p.featured ? "rgb-split text-foreground" : "text-foreground"
                )}
              >
                {p.price}
              </span>
              {p.cadence && (
                <span className="font-mono text-xs text-muted-foreground">
                  {p.cadence}
                </span>
              )}
            </div>
            <p className="mt-2 font-mono text-[13px] text-muted-foreground">
              {p.tagline}
            </p>

            <ul className="mt-6 flex-1 space-y-3">
              {p.features.map((f) => (
                <li
                  key={f}
                  className="flex items-start gap-2.5 font-mono text-[13px] text-foreground/90"
                >
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  {f}
                </li>
              ))}
            </ul>

            <Button
              onClick={() => go("#contact")}
              className={cn(
                "mt-8 w-full cursor-pointer rounded-md font-mono text-xs uppercase tracking-widest transition-all active:scale-[0.98]",
                p.featured
                  ? "bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-[0_0_24px_-6px_var(--primary)]"
                  : "bg-nav-button text-foreground hover:bg-secondary"
              )}
            >
              {p.cta}
            </Button>
          </div>
        ))}
      </div>
    </section>
  )
}
