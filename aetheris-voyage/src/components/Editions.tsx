import { Check } from "lucide-react"
import { EDITIONS } from "@/data"
import { Reveal } from "./Reveal"
import { cn } from "@/lib/utils"

export function Editions() {
  const go = () =>
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="editions" className="relative px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-14 text-center">
          <span className="date-stamp text-xs uppercase tracking-[0.2em]">
            ✦ Editions
          </span>
          <h2 className="mx-auto mt-3 max-w-2xl font-display text-4xl leading-tight text-ink sm:text-6xl">
            Choose your{" "}
            <span className="italic text-rust">exposure.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-ink-soft">
            Every edition includes your developed photo book. No hidden fees, no
            digital noise — just the journey, printed warm.
          </p>
        </Reveal>

        <div className="grid items-stretch gap-7 lg:grid-cols-3">
          {EDITIONS.map((e, i) => {
            const Icon = e.icon
            return (
              <Reveal key={e.name} delay={i * 0.1} className="h-full">
                <div
                  className={cn(
                    "relative flex h-full flex-col rounded-frame p-8 transition-transform duration-500 hover:-translate-y-1",
                    e.featured
                      ? "bg-ink text-cream shadow-film ring-2 ring-rust"
                      : "paper-card text-ink"
                  )}
                >
                  {e.featured && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-frame bg-rust px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-cream shadow-film">
                      {e.note}
                    </span>
                  )}
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "grid size-12 place-items-center rounded-frame border",
                        e.featured
                          ? "border-cream/25 text-pink"
                          : "border-ink/20 text-teal"
                      )}
                    >
                      <Icon className="size-5.5" strokeWidth={1.5} />
                    </span>
                    {!e.featured && (
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/70">
                        {e.note}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-6 font-display text-3xl">{e.name}</h3>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-display text-4xl">{e.price}</span>
                    <span
                      className={cn(
                        "font-mono text-[11px] uppercase tracking-[0.12em]",
                        e.featured ? "text-cream/60" : "text-ink-soft/70"
                      )}
                    >
                      {e.cadence}
                    </span>
                  </div>

                  <ul className="mt-7 flex-1 space-y-3">
                    {e.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm">
                        <Check
                          className={cn(
                            "mt-0.5 size-4 shrink-0",
                            e.featured ? "text-pink" : "text-teal"
                          )}
                          strokeWidth={2.5}
                        />
                        <span
                          className={e.featured ? "text-cream/85" : "text-ink-soft"}
                        >
                          {f}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={go}
                    className={cn(
                      "mt-8 w-full cursor-pointer rounded-frame py-3.5 font-mono text-xs uppercase tracking-[0.14em] transition-transform hover:-translate-y-0.5",
                      e.featured
                        ? "bg-cream text-ink shadow-film"
                        : "border border-ink/30 bg-cream-deep/40 text-ink hover:bg-cream-deep/70"
                    )}
                  >
                    Reserve {e.name}
                  </button>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
