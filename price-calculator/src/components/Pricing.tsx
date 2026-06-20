import { Check } from "lucide-react"
import { Reveal } from "./Reveal"

const tiers = [
  {
    name: "Design",
    price: "$399",
    unit: "base + $100 / page",
    body: "Pixel-precise Figma system, ready to hand to any developer.",
    features: ["Full design system", "Responsive layouts", "Source Figma file", "Two revision rounds"],
    featured: false,
  },
  {
    name: "Design + Build",
    price: "$499",
    unit: "base + $200 / page",
    body: "End to end. We design it, build it, and ship it on a fixed date.",
    features: [
      "Everything in Design",
      "Production front-end",
      "CMS wiring + handover",
      "Fixed launch date",
      "Speed & SEO baseline",
    ],
    featured: true,
  },
  {
    name: "Development",
    price: "$199",
    unit: "base + $100 / page",
    body: "Bring the design — we build it cleanly on a modular grid.",
    features: ["Pixel-faithful build", "Component library", "Accessibility pass", "Source repository"],
    featured: false,
  },
]

export function Pricing() {
  return (
    <section id="pricing" className="border-b border-line bg-paper">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid grid-cols-12 gap-x-4 border-b border-line-soft py-10 md:py-14">
          <div className="col-span-12 lg:col-span-3">
            <span className="kicker">Base rates</span>
          </div>
          <div className="col-span-12 lg:col-span-9">
            <h2 className="max-w-3xl text-3xl font-bold tracking-tight md:text-5xl">
              The numbers behind
              <br />
              the <span className="text-accent">calculator.</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3">
          {tiers.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.07}>
              <article
                className={
                  "flex h-full flex-col border-b border-line-soft p-8 md:p-10 lg:[&:not(:last-child)]:border-r " +
                  (t.featured ? "bg-ink text-paper" : "bg-paper")
                }
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold tracking-tight">{t.name}</h3>
                  {t.featured && (
                    <span className="bg-accent px-2 py-1 font-mono text-[0.65rem] tracking-widest text-accent-ink uppercase">
                      Popular
                    </span>
                  )}
                </div>

                <div className="mt-7 flex items-baseline gap-2">
                  <span className="tnum text-5xl font-bold tracking-[-0.04em]">
                    {t.price}
                  </span>
                </div>
                <p
                  className={
                    "mt-2 font-mono text-xs " +
                    (t.featured ? "text-paper/60" : "text-muted")
                  }
                >
                  {t.unit}
                </p>

                <p
                  className={
                    "mt-5 text-base leading-relaxed " +
                    (t.featured ? "text-paper/80" : "text-muted")
                  }
                >
                  {t.body}
                </p>

                <ul className="mt-7 flex-1 space-y-3">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <Check
                        className={
                          "mt-0.5 size-4 shrink-0 " +
                          (t.featured ? "text-accent" : "text-ink")
                        }
                        strokeWidth={2.5}
                      />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#calculator"
                  onClick={(e) => {
                    e.preventDefault()
                    document
                      .querySelector("#calculator")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }}
                  className={
                    "mt-8 flex h-12 cursor-pointer items-center justify-center font-medium transition-colors " +
                    (t.featured
                      ? "bg-accent text-accent-ink hover:bg-paper hover:text-ink"
                      : "border border-ink hover:bg-ink hover:text-paper")
                  }
                >
                  Estimate this →
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
