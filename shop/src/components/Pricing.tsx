import { useState } from "react"
import { Check, Leaf } from "lucide-react"
import { Reveal } from "./Reveal"
import { Daisy } from "./Daisy"
import { cn } from "@/lib/utils"

const PLANS = [
  {
    name: "Single Bloom",
    tag: "One bottle",
    monthly: 68,
    yearly: 68,
    note: "one-time",
    features: [
      "One 100ml botanical perfume",
      "Seed-paper wrap to plant",
      "Carbon-neutral delivery",
      "One tree planted",
    ],
    featured: false,
  },
  {
    name: "The Meadow",
    tag: "Most loved",
    monthly: 54,
    yearly: 45,
    note: "per bottle",
    features: [
      "A new wild scent each season",
      "Member-only micro-batches",
      "Free refills, plastic-free",
      "Four trees planted a year",
      "Skip or pause any time",
    ],
    featured: true,
  },
  {
    name: "Whole Field",
    tag: "Gifting & home",
    monthly: 162,
    yearly: 162,
    note: "trio set",
    features: [
      "All three signature scents",
      "Hand-poured travel sprays",
      "Dried daisy room sachet",
      "Three trees planted",
    ],
    featured: false,
  },
]

export function Pricing() {
  const [yearly, setYearly] = useState(true)

  return (
    <section id="order" className="relative bg-cream py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-moss">
            Bring the meadow home
          </p>
          <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-medium text-forest-deep">
            Choose how the wild reaches you.
          </h2>

          {/* organic toggle */}
          <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-forest/15 bg-petal p-1.5 soft-shadow">
            <button
              onClick={() => setYearly(false)}
              className={cn(
                "rounded-full px-5 py-2 text-sm font-semibold transition-all cursor-pointer",
                !yearly ? "bg-forest text-petal" : "text-bark/60"
              )}
            >
              One-time
            </button>
            <button
              onClick={() => setYearly(true)}
              className={cn(
                "flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-all cursor-pointer",
                yearly ? "bg-forest text-petal" : "text-bark/60"
              )}
            >
              Subscribe
              <span className="rounded-full bg-pollen px-2 py-0.5 text-[0.65rem] font-bold text-bark">
                save 17%
              </span>
            </button>
          </div>
        </Reveal>

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 90} className="h-full">
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-[2rem] border p-8 transition-all hover:-translate-y-1",
                  p.featured
                    ? "border-forest/30 bg-forest text-petal bloom-shadow scale-[1.02]"
                    : "border-forest/12 bg-petal text-bark soft-shadow hover:shadow-leaf"
                )}
              >
                {p.featured && (
                  <Daisy className="anim-spin-slow absolute -right-3 -top-3 h-12 w-12" />
                )}
                <div className="flex items-center justify-between">
                  <h3
                    className={cn(
                      "font-display text-2xl font-semibold",
                      p.featured ? "text-petal" : "text-forest-deep"
                    )}
                  >
                    {p.name}
                  </h3>
                  <span
                    className={cn(
                      "rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide",
                      p.featured
                        ? "bg-pollen text-bark"
                        : "bg-sage/50 text-forest-deep"
                    )}
                  >
                    {p.tag}
                  </span>
                </div>

                <div className="mt-6 flex items-end gap-1">
                  <span
                    className={cn(
                      "font-display text-5xl font-semibold",
                      p.featured ? "text-pollen" : "text-forest-deep"
                    )}
                  >
                    ${yearly ? p.yearly : p.monthly}
                  </span>
                  <span
                    className={cn(
                      "pb-1.5 text-sm",
                      p.featured ? "text-petal/70" : "text-bark/55"
                    )}
                  >
                    {p.note}
                  </span>
                </div>

                <ul className="mt-7 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <span
                        className={cn(
                          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                          p.featured ? "bg-pollen text-bark" : "bg-sage/50 text-forest"
                        )}
                      >
                        <Check className="h-3 w-3" />
                      </span>
                      <span className={p.featured ? "text-petal/85" : "text-bark/70"}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault()
                    document
                      .querySelector("#contact")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }}
                  className={cn(
                    "mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-semibold transition-transform hover:-translate-y-0.5 cursor-pointer",
                    p.featured
                      ? "bg-pollen text-bark shadow-bloom"
                      : "bg-forest text-petal shadow-leaf"
                  )}
                >
                  <Leaf className="h-4 w-4" />
                  Choose {p.name}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
