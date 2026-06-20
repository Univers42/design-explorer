import { Check } from "lucide-react"
import { PLANS } from "@/data"
import { cn } from "@/lib/utils"

export default function Plans() {
  const go = () =>
    document.querySelector("#letters")?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="plans" className="border-t border-rule bg-paper-2/40 py-20 lg:py-28">
      <div className="mx-auto w-[92%] max-w-[1320px]">
        <div className="rule-heavy flex flex-wrap items-end justify-between gap-4 pt-4">
          <div>
            <span className="label-mono text-vermillion">Section D · Subscriptions</span>
            <h2
              className="mt-3 font-serif tracking-[-0.025em] text-ink"
              style={{ fontWeight: 600, fontSize: "clamp(2rem, 5vw, 3.6rem)", lineHeight: 1 }}
            >
              Choose your edition
            </h2>
          </div>
          <p className="max-w-[34ch] font-sans text-ink-faint leading-relaxed">
            Every plan ships the full grid. Pay only for the size of your desk.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px border border-ink bg-ink lg:grid-cols-3">
          {PLANS.map((plan) => (
            <article
              key={plan.name}
              className={cn(
                "reveal flex flex-col p-8 md:p-9",
                plan.featured ? "bg-ink text-paper" : "bg-paper text-ink"
              )}
            >
              <div className="flex items-center justify-between">
                <span
                  className={cn(
                    "label-mono",
                    plan.featured ? "text-vermillion" : "text-vermillion"
                  )}
                >
                  {plan.name}
                </span>
                {plan.featured && (
                  <span className="border border-vermillion bg-vermillion px-2 py-0.5 label-mono text-[0.6rem] text-white">
                    Editor's pick
                  </span>
                )}
              </div>

              <div className="mt-6 flex items-baseline gap-2">
                <span
                  className="tnum font-serif tracking-[-0.02em]"
                  style={{ fontWeight: 700, fontSize: "clamp(2.6rem, 6vw, 3.6rem)", lineHeight: 1 }}
                >
                  {plan.price}
                </span>
                <span
                  className={cn(
                    "label-mono",
                    plan.featured ? "text-paper/70" : "text-ink-faint"
                  )}
                >
                  {plan.cadence}
                </span>
              </div>

              <p
                className={cn(
                  "mt-3 font-serif text-lg italic",
                  plan.featured ? "text-paper/85" : "text-ink-soft"
                )}
              >
                {plan.blurb}
              </p>

              <ul className="mt-7 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 font-sans text-[0.96rem]">
                    <Check
                      className={cn(
                        "mt-0.5 size-4 shrink-0",
                        plan.featured ? "text-vermillion" : "text-vermillion"
                      )}
                    />
                    <span className={plan.featured ? "text-paper/90" : "text-ink-soft"}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                onClick={go}
                className={cn(
                  "mt-8 cursor-pointer border-2 px-6 py-3 label-mono transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
                  plan.featured
                    ? "border-paper bg-paper text-ink hover:bg-vermillion hover:border-vermillion hover:text-white focus-visible:ring-paper focus-visible:ring-offset-ink"
                    : "border-ink bg-transparent text-ink hover:bg-ink hover:text-paper focus-visible:ring-ink focus-visible:ring-offset-paper"
                )}
              >
                Subscribe
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
