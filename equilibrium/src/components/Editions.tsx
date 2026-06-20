import { Check } from "lucide-react"
import { EDITIONS } from "@/data"
import { cn } from "@/lib/utils"

export default function Editions() {
  const go = () =>
    document.querySelector("#join")?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="editions" className="border-t-[1.5px] border-ink py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <span className="label-mono">§ Editions</span>
            <h2 className="mt-3 font-display text-4xl font-medium leading-tight tracking-tight sm:text-5xl">
              Choose your binding.
            </h2>
          </div>
          <p className="font-body text-pencil sm:max-w-xs sm:text-right">
            Pay nothing to start. Cancel by simply closing the book — no
            questions, no friction.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {EDITIONS.map((e) => (
            <article
              key={e.name}
              className={cn(
                "relative flex flex-col p-7",
                e.featured
                  ? "sheet bg-ink text-paper"
                  : "border-[1.5px] border-ink bg-paper text-ink"
              )}
            >
              {e.featured && (
                <span className="absolute -top-3 left-7 bg-stamp px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-paper">
                  Most read
                </span>
              )}

              <h3
                className={cn(
                  "font-display text-2xl font-semibold",
                  e.featured ? "text-paper" : "text-ink"
                )}
              >
                {e.name}
              </h3>
              <p
                className={cn(
                  "mt-1 font-body text-sm",
                  e.featured ? "text-paper/70" : "text-pencil"
                )}
              >
                {e.blurb}
              </p>

              <div className="mt-6 flex items-baseline gap-1">
                <span className="font-display text-5xl font-semibold">
                  ${e.price}
                </span>
                <span
                  className={cn(
                    "font-mono text-sm",
                    e.featured ? "text-paper/60" : "text-faint"
                  )}
                >
                  /{e.cadence}
                </span>
              </div>

              <ul className="mt-7 space-y-3 border-t pt-6 text-sm"
                  style={{ borderColor: e.featured ? "rgba(253,251,247,0.2)" : "" }}>
                {e.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check
                      size={16}
                      className={cn(
                        "mt-0.5 shrink-0",
                        e.featured ? "text-paper" : "text-stamp"
                      )}
                    />
                    <span
                      className={cn(
                        "font-body",
                        e.featured ? "text-paper/90" : "text-ink-soft"
                      )}
                    >
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                onClick={go}
                className={cn(
                  "ink-btn mt-7 w-full cursor-pointer",
                  e.featured
                    ? "border-paper bg-paper text-ink hover:bg-paper [box-shadow:4px_4px_0_0_var(--color-paper)] hover:[box-shadow:2px_2px_0_0_var(--color-paper)] hover:translate-x-0.5 hover:translate-y-0.5"
                    : "ink-btn-ghost"
                )}
              >
                {e.cta}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
