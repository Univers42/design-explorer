import { Check } from "lucide-react"
import { useReveal } from "@/lib/useReveal"
import { cn } from "@/lib/utils"

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
}

const TIERS = [
  {
    name: "Polaroid",
    price: "$0",
    cadence: "/ forever",
    blurb: "A pocket camera for everyday curiosity.",
    features: ["50 questions a day", "Cited sources", "Web + docs", "Single seat"],
    featured: false,
  },
  {
    name: "35mm",
    price: "$18",
    cadence: "/ month",
    blurb: "The working photographer's kit. Most developed.",
    features: [
      "Unlimited questions",
      "Real-time answers",
      "Archival source receipts",
      "Reel exports (PDF / MD)",
      "Priority darkroom",
    ],
    featured: true,
  },
  {
    name: "Studio",
    price: "$49",
    cadence: "/ seat / mo",
    blurb: "A full production house for the whole crew.",
    features: ["Everything in 35mm", "Shared shoots", "Admin & SSO", "Custom lenses (API)"],
    featured: false,
  },
]

export function Pricing() {
  const ref = useReveal<HTMLDivElement>()
  return (
    <section id="pricing" className="relative scroll-mt-24 py-20 sm:py-28">
      <div ref={ref} className="reveal mx-auto max-w-7xl px-5 sm:px-8">
        <header className="mb-14 text-center">
          <span className="font-type text-xs uppercase tracking-[0.3em] text-rust">
            Choose your film stock
          </span>
          <h2 className="mx-auto mt-3 max-w-2xl font-display text-4xl leading-tight text-ink sm:text-5xl">
            Editions for every kind of curiosity.
          </h2>
        </header>

        <div className="grid items-stretch gap-7 md:grid-cols-3">
          {TIERS.map((t) => (
            <div
              key={t.name}
              className={cn(
                "relative flex flex-col rounded-sm border p-7 transition-transform duration-500 hover:-translate-y-1.5",
                t.featured
                  ? "border-ink bg-ink text-cream shadow-[6px_8px_0_0_var(--color-rust)]"
                  : "border-ink/20 bg-[#fbf4e3] text-ink shadow-[0_14px_30px_-18px_rgba(28,18,8,0.5)]"
              )}
            >
              {t.featured && (
                <span className="absolute -top-3 right-6 rotate-2 rounded-sm bg-rust px-3 py-1 font-type text-[10px] uppercase tracking-[0.24em] text-cream shadow-[var(--shadow-stamp)]">
                  Best exposure
                </span>
              )}

              <h3 className={cn("font-display text-3xl", t.featured ? "text-cream" : "text-ink")}>
                {t.name}
              </h3>
              <p className={cn("mt-1 font-body text-sm", t.featured ? "text-cream/70" : "text-ink-soft")}>
                {t.blurb}
              </p>

              <div className="mt-6 flex items-end gap-1">
                <span className={cn("font-display text-5xl", t.featured ? "text-sepia" : "text-rust")}>
                  {t.price}
                </span>
                <span className={cn("mb-1.5 font-type text-xs uppercase tracking-[0.18em]", t.featured ? "text-cream/60" : "text-ink-soft")}>
                  {t.cadence}
                </span>
              </div>

              <div className={cn("my-6 h-px w-full", t.featured ? "bg-cream/20" : "bg-ink/15")} />

              <ul className="flex-1 space-y-3">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 font-body text-[15px]">
                    <Check className={cn("mt-0.5 h-4 w-4 shrink-0", t.featured ? "text-sepia" : "text-teal-deep")} />
                    <span className={t.featured ? "text-cream/90" : "text-ink-soft"}>{f}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => scrollTo("contact")}
                className={cn(
                  "stamp-btn mt-8 cursor-pointer rounded-sm px-5 py-3 font-type text-sm uppercase tracking-[0.18em]",
                  t.featured ? "bg-sepia text-film" : "bg-ink text-cream"
                )}
              >
                Load this roll
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
