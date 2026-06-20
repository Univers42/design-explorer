import { Check } from "lucide-react"
import { FadeUp } from "./FadeUp"
import { pricing } from "@/data"
import { cn } from "@/lib/utils"

export function Pricing() {
  return (
    <section id="pricing" className="relative py-24">
      <div className="mx-auto max-w-[1180px] px-4">
        <FadeUp>
          <span className="eyebrow">Pricing</span>
          <h2
            className="mt-3 max-w-2xl font-normal leading-[1.05]"
            style={{ fontSize: "clamp(26px,3vw,42px)" }}
          >
            Pay for capacity, not for surprises.
          </h2>
          <p className="mt-4 max-w-xl text-muted">
            Committed capacity with transparent per-GiB pricing. The deeper your
            tiers, the lower your effective rate.
          </p>
        </FadeUp>

        <div className="mt-12 grid items-end gap-6 lg:grid-cols-3">
          {pricing.map((plan, i) => (
            <FadeUp key={plan.name} delay={i * 0.08}>
              <div
                className={cn(
                  "layer-card lift relative flex h-full flex-col rounded-3xl p-7",
                  plan.featured && "lg:-mt-6"
                )}
                style={
                  plan.featured
                    ? { boxShadow: "var(--elevation-4), var(--glow-accent)" }
                    : undefined
                }
              >
                {plan.featured && (
                  <span
                    className="float-badge absolute -top-3 right-7 rounded-full bg-accent-2 px-3 py-1 text-[10px] uppercase tracking-widest text-bg"
                    style={{ fontFamily: "var(--font-mono)" }}
                  >
                    Most popular
                  </span>
                )}
                <div className="mono text-xs uppercase tracking-widest text-accent">
                  {plan.name}
                </div>
                <div className="mt-4 flex items-baseline gap-2">
                  <span
                    className="text-ink"
                    style={{ fontFamily: "var(--font-mono)", fontSize: "clamp(28px,3vw,40px)" }}
                  >
                    {plan.price}
                  </span>
                  <span className="text-xs text-muted">{plan.unit}</span>
                </div>
                <p className="mt-2 text-sm text-muted">{plan.tagline}</p>
                <ul className="mt-6 flex-1 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-ink/90">
                      <Check className="mt-0.5 size-4 shrink-0 text-accent-2" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className={cn(
                    "focus-ring mt-7 inline-flex items-center justify-center rounded-full px-5 py-3 transition-all hover:-translate-y-0.5",
                    plan.featured
                      ? "elev-3 bg-accent-2 text-bg"
                      : "glass-pill text-ink hover:brightness-110"
                  )}
                  style={{ fontFamily: "var(--font-mono)", fontSize: 13 }}
                >
                  {plan.cta}
                </a>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
