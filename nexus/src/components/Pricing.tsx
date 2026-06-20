import { Check } from "lucide-react"
import { PLANS } from "@/data"
import { Reveal } from "./Reveal"
import { cn } from "@/lib/utils"

export function Pricing() {
  const go = () =>
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="news" className="layer-bg relative py-24 sm:py-32">
      <div className="grid-plane absolute inset-0 opacity-40" />
      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="font-akshar text-xs uppercase tracking-[0.18em] text-[var(--color-accent)]">
            Engagements
          </span>
          <h2 className="mt-3 font-akshar text-3xl font-medium leading-tight tracking-[-0.02em] text-foreground sm:text-4xl lg:text-5xl">
            Partner at the <span className="heading-gradient">right altitude</span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            From advisory sprints to multi-year transformation — pick the layer
            that fits where you are today.
          </p>
        </Reveal>

        <div className="mt-16 grid items-center gap-6 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <div
                className={cn(
                  "relative h-full rounded-2xl border p-7 transition-all duration-500",
                  p.featured
                    ? "border-transparent bg-primary text-white elev-4 lg:-translate-y-4 lg:scale-[1.03]"
                    : "layer-card"
                )}
              >
                {p.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[linear-gradient(90deg,#1f6feb,#15c8e0)] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white elev-2">
                    Most popular
                  </span>
                )}
                <h3
                  className={cn(
                    "font-akshar text-xl font-medium",
                    p.featured ? "text-white" : "text-foreground"
                  )}
                >
                  {p.name}
                </h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span
                    className={cn(
                      "font-akshar text-4xl font-semibold tracking-tight",
                      p.featured ? "text-white" : "text-foreground"
                    )}
                  >
                    {p.price}
                  </span>
                  <span
                    className={cn(
                      "text-sm",
                      p.featured ? "text-white/60" : "text-muted-foreground"
                    )}
                  >
                    {p.cadence}
                  </span>
                </div>
                <p
                  className={cn(
                    "mt-3 text-sm leading-relaxed",
                    p.featured ? "text-white/75" : "text-muted-foreground"
                  )}
                >
                  {p.desc}
                </p>
                <ul className="mt-6 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <Check
                        className={cn(
                          "mt-0.5 size-4 shrink-0",
                          p.featured
                            ? "text-[var(--color-accent-2)]"
                            : "text-[var(--color-accent)]"
                        )}
                      />
                      <span
                        className={p.featured ? "text-white/85" : "text-foreground"}
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={go}
                  className={cn(
                    "mt-7 w-full rounded-xl px-5 py-3 font-akshar text-sm uppercase tracking-[0.06em] transition-all",
                    p.featured
                      ? "bg-white text-primary hover:bg-white/90"
                      : "bg-primary text-white hover:elev-3 hover:-translate-y-0.5"
                  )}
                >
                  {p.featured ? "Build with us" : "Get started"}
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
