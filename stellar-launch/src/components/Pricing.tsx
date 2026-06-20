import { Check } from "lucide-react"
import { tiers } from "@/data"
import { Reveal } from "./Reveal"
import { cn } from "@/lib/utils"

export function Pricing() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="pricing" className="scroll-mt-28 px-3 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <span className="text-xs font-700 uppercase tracking-[0.3em] text-clay-violet-deep">
            [ entry tiers ]
          </span>
          <h2 className="font-display mt-4 text-4xl font-700 leading-tight text-clay-ink sm:text-6xl">
            Pick how far you <span className="text-gradient-clay">go</span>
          </h2>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-3">
          {tiers.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <div
                className={cn(
                  "flex h-full flex-col rounded-[40px] p-8",
                  t.featured ? "clay" : "clay-soft"
                )}
              >
                {t.featured && (
                  <span
                    className="clay-chip mb-4 inline-flex w-fit rounded-full px-4 py-1.5 text-xs font-700 uppercase tracking-[0.18em] text-white"
                    style={{ ["--c1" as string]: "#c4b5fd", ["--c2" as string]: "#8b5cf6" }}
                  >
                    Most chosen
                  </span>
                )}
                <h3 className="font-display text-2xl font-700 text-clay-ink">
                  {t.name}
                </h3>
                <p className="mt-1 text-sm font-500 text-clay-muted">
                  {t.tagline}
                </p>
                <div className="mt-5 flex items-end gap-1">
                  <span className="font-display text-5xl font-700 text-gradient-clay">
                    {t.price}
                  </span>
                  {t.price !== "Free" && (
                    <span className="mb-2 text-sm font-600 text-clay-muted">
                      / entry
                    </span>
                  )}
                </div>
                <ul className="mt-6 flex flex-1 flex-col gap-3">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm font-500 text-clay-ink">
                      <span
                        className="clay-chip flex h-6 w-6 shrink-0 items-center justify-center rounded-xl text-white"
                        style={{ ["--c1" as string]: "#a7f3d0", ["--c2" as string]: "#6ee7b7" }}
                      >
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => go("#entry")}
                  className={cn(
                    "mt-8 cursor-pointer rounded-3xl px-6 py-3.5 text-base font-700",
                    t.featured
                      ? "clay-btn"
                      : "clay squish text-clay-ink"
                  )}
                >
                  {t.cta}
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
