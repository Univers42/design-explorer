import { Check } from "lucide-react"
import { tiers } from "@/data"
import { useReveal } from "@/lib/useReveal"
import { cn } from "@/lib/utils"

export function Membership() {
  const ref = useReveal<HTMLElement>()

  return (
    <section id="membership" ref={ref} className="border-b border-rule bg-ink text-paper">
      <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
        <div className="reveal mb-12 grid grid-cols-1 items-end gap-6 border-b border-paper/20 pb-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="folio mb-3 text-paper/60">№ 05 — Membership</p>
            <h2 className="display text-[clamp(2.4rem,5.5vw,4.8rem)] font-black text-paper">
              Join the <span className="italic font-medium text-accent">House</span>.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-paper/70 lg:col-span-4">
            Three ways to read the house — from the quarterly issue to a
            dedicated couturier. No noise, only access.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px bg-paper/15 md:grid-cols-3">
          {tiers.map((t) => (
            <div
              key={t.name}
              className={cn(
                "reveal flex flex-col p-7 lg:p-9",
                t.featured ? "bg-accent text-white" : "bg-ink"
              )}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-2xl font-bold">{t.name}</h3>
                {t.featured && (
                  <span className="bg-white px-2 py-1 font-mono text-[0.58rem] uppercase tracking-[0.2em] text-accent">
                    Most chosen
                  </span>
                )}
              </div>
              <p
                className={cn(
                  "mt-2 text-sm",
                  t.featured ? "text-white/80" : "text-paper/60"
                )}
              >
                {t.note}
              </p>

              <div className="mt-7 flex items-baseline gap-2">
                <span className="font-display text-5xl font-black">{t.price}</span>
                <span
                  className={cn(
                    "font-mono text-[0.66rem] uppercase tracking-[0.18em]",
                    t.featured ? "text-white/80" : "text-paper/55"
                  )}
                >
                  {t.cadence}
                </span>
              </div>

              <ul className="mt-7 flex flex-1 flex-col gap-3">
                {t.perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-3 text-sm">
                    <Check
                      size={16}
                      className={cn(
                        "mt-0.5 shrink-0",
                        t.featured ? "text-white" : "text-accent"
                      )}
                    />
                    <span className={t.featured ? "text-white/90" : "text-paper/85"}>
                      {perk}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() =>
                  document.querySelector("#subscribe")?.scrollIntoView({
                    behavior: "smooth",
                  })
                }
                className={cn(
                  "mt-8 cursor-pointer px-6 py-3.5 font-mono text-[0.72rem] uppercase tracking-[0.18em] transition-colors",
                  t.featured
                    ? "bg-white text-accent hover:bg-paper"
                    : "border border-paper/40 text-paper hover:bg-paper hover:text-ink"
                )}
              >
                {t.price === "By request" ? "Request invitation" : "Become a member"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
