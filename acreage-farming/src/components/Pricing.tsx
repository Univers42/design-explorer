import { Check } from "lucide-react"
import { plans } from "@/data"
import { Reveal } from "./Reveal"
import { cn } from "@/lib/utils"

export function Pricing() {
  return (
    <section id="plans" className="relative px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-leaf">
            Plans that grow with you
          </p>
          <h2 className="mt-3 font-serif text-4xl text-bark text-balance sm:text-5xl">
            Start with a single field
          </h2>
          <p className="mt-4 text-lg text-soil/85 text-pretty">
            Plant for free on your first 25 acres. Pay only as the land — and
            your confidence in it — keeps growing.
          </p>
        </Reveal>

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08} className="h-full">
              <div
                className={cn(
                  "relative flex h-full flex-col p-8 transition-all duration-500",
                  p.featured
                    ? "rounded-[2rem] bg-gradient-to-b from-forest to-leaf text-cream shadow-[0_30px_70px_-24px_rgba(30,86,49,0.6)] lg:-translate-y-3 lg:scale-[1.03]"
                    : "card-organic hover:-translate-y-1.5 hover:shadow-leaf"
                )}
              >
                {p.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-bloom px-4 py-1 text-xs font-bold uppercase tracking-wider text-bark shadow-soft">
                    Most planted
                  </span>
                )}
                <h3
                  className={cn(
                    "font-serif text-2xl font-semibold",
                    p.featured ? "text-cream" : "text-bark"
                  )}
                >
                  {p.name}
                </h3>
                <p
                  className={cn(
                    "mt-1.5 text-sm",
                    p.featured ? "text-cream/80" : "text-soil/80"
                  )}
                >
                  {p.blurb}
                </p>

                <div className="mt-6 flex items-end gap-1.5">
                  <span
                    className={cn(
                      "font-serif text-5xl font-semibold",
                      p.featured ? "text-cream" : "text-forest"
                    )}
                  >
                    {p.price}
                  </span>
                  {p.cadence && (
                    <span
                      className={cn(
                        "mb-1.5 text-sm",
                        p.featured ? "text-cream/70" : "text-muted-foreground"
                      )}
                    >
                      {p.cadence}
                    </span>
                  )}
                </div>

                <ul className="mt-7 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-[15px]">
                      <span
                        className={cn(
                          "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full",
                          p.featured
                            ? "bg-cream/20 text-cream"
                            : "bg-moss/15 text-leaf"
                        )}
                      >
                        <Check className="size-3.5" />
                      </span>
                      <span className={p.featured ? "text-cream/90" : "text-soil"}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={cn(
                    "mt-8 inline-flex cursor-pointer items-center justify-center rounded-full px-6 py-3.5 text-base font-semibold transition-all active:scale-[0.97]",
                    p.featured
                      ? "bg-cream text-forest hover:bg-paper"
                      : "bg-forest text-cream hover:bg-leaf"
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
