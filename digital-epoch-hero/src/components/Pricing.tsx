import { Check } from "lucide-react"
import { PLANS } from "@/data"
import { Reveal } from "./Reveal"
import { cn } from "@/lib/utils"

/* Swiss pricing — three equal columns, hairline dividers, one inked feature plan. */
export function Pricing() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="index" className="border-t border-line bg-paper">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid grid-cols-12 gap-x-4 py-14 md:py-20">
          <div className="col-span-12 lg:col-span-3">
            <span className="label flex items-center gap-3">
              <span className="inline-block size-2 bg-accent" />
              03 — Access
            </span>
          </div>
          <div className="col-span-12 mt-6 lg:col-span-9 lg:mt-0">
            <h2 className="max-w-[20ch] font-display text-[32px] leading-[1.05] font-medium tracking-[-0.02em] text-ink md:text-[48px]">
              Transparent access. Priced by ambition, not lock-in.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 border border-line lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal
              key={p.name}
              delay={i * 0.07}
              className={cn(
                "flex flex-col border-line p-8 md:p-10",
                i > 0 && "border-t lg:border-t-0 lg:border-l",
                p.featured && "bg-ink text-paper"
              )}
            >
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    "font-mono text-[12px] uppercase tracking-[0.16em]",
                    p.featured ? "text-paper/70" : "text-mute"
                  )}
                >
                  {p.name}
                </span>
                {p.featured && (
                  <span className="bg-accent px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white">
                    Popular
                  </span>
                )}
              </div>

              <div className="mt-7 flex items-baseline gap-2">
                <span className="font-display text-[44px] leading-none font-semibold tracking-tight tabular">
                  {p.price}
                </span>
                <span
                  className={cn(
                    "font-mono text-[12px]",
                    p.featured ? "text-paper/60" : "text-mute"
                  )}
                >
                  {p.cadence}
                </span>
              </div>

              <p
                className={cn(
                  "mt-4 text-[14px] leading-relaxed",
                  p.featured ? "text-paper/70" : "text-mute"
                )}
              >
                {p.summary}
              </p>

              <ul className="mt-8 flex-1 space-y-3.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-[14px]">
                    <Check
                      className={cn(
                        "mt-0.5 size-4 shrink-0",
                        p.featured ? "text-accent" : "text-ink"
                      )}
                      strokeWidth={2.4}
                    />
                    <span className={p.featured ? "text-paper/90" : "text-ink"}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => go("#contact")}
                className={cn(
                  "mt-10 flex h-12 cursor-pointer items-center justify-center font-mono text-[12px] font-medium uppercase tracking-[0.12em] transition-colors",
                  p.featured
                    ? "bg-accent text-white hover:bg-paper hover:text-ink"
                    : "border border-ink text-ink hover:bg-ink hover:text-paper"
                )}
              >
                {p.price === "Custom" ? "Talk to us" : "Start building"}
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
