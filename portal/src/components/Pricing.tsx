import { Check } from "lucide-react"
import { cn } from "@/lib/utils"
import { pricing } from "@/data"

export default function Pricing() {
  const go = () =>
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })

  return (
    <section
      id="pricing"
      className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 md:px-10 md:py-32"
    >
      <div className="mx-auto max-w-2xl text-center">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-acid">
          # pricing
        </span>
        <h2 className="mt-4 font-mono text-[clamp(2rem,5vw,3.4rem)] font-extrabold tracking-tighter">
          Priced like a tool, not a tax.
        </h2>
        <p className="mt-4 text-muted">
          Start free forever. Upgrade when your catalog outgrows your README.
        </p>
      </div>

      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {pricing.map((p) => (
          <div
            key={p.name}
            data-cursor="hover"
            className={cn(
              "relative flex flex-col rounded-3xl border p-8 transition-transform duration-300 hover:-translate-y-1.5",
              p.featured
                ? "border-acid bg-surface-2 shadow-[0_0_60px_rgba(173,255,47,0.18)]"
                : "border-line bg-surface"
            )}
          >
            {p.featured && (
              <span className="absolute -top-3 left-8 rounded-full bg-acid px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-widest text-bg">
                most loved
              </span>
            )}
            <h3 className="font-mono text-lg font-bold">{p.name}</h3>
            <p className="mt-2 text-sm text-muted">{p.blurb}</p>
            <div className="mt-6 flex items-end gap-1">
              <span className="font-mono text-4xl font-extrabold tracking-tight">
                {p.price}
              </span>
              <span className="mb-1 font-mono text-sm text-faint">
                {p.cadence}
              </span>
            </div>
            <ul className="mt-7 flex-1 space-y-3">
              {p.features.map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm">
                  <Check className="size-4 shrink-0 text-acid" />
                  <span className="text-muted">{f}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              data-magnetic
              onClick={go}
              className={cn(
                "mt-8 w-full rounded-full px-6 py-3 font-mono text-sm font-bold transition-shadow",
                p.featured
                  ? "bg-acid text-bg shadow-[0_0_24px_rgba(173,255,47,0.4)] hover:shadow-[0_0_44px_rgba(173,255,47,0.65)]"
                  : "liquid-glass text-fg"
              )}
            >
              {p.cta}
            </button>
          </div>
        ))}
      </div>
    </section>
  )
}
