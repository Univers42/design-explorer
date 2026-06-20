import { Check } from "lucide-react"
import { FadeDown } from "@/components/FadeDown"
import { cn } from "@/lib/utils"
import { plans } from "@/data"

export function Pricing() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="pricing" className="scroll-mt-20 px-5 py-24">
      <div className="mx-auto max-w-[1100px]">
        <div className="mx-auto max-w-2xl text-center">
          <FadeDown>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-400">
              Pricing
            </p>
          </FadeDown>
          <FadeDown delay={0.08}>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tighter-custom md:text-5xl">
              One fee. Always visible.
            </h2>
          </FadeDown>
          <FadeDown delay={0.14}>
            <p className="mt-4 text-lg text-neutral-600">
              Pick the plan that fits how you send. No subscriptions, no hidden
              margins — just a clear fee per transfer.
            </p>
          </FadeDown>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {plans.map((p, i) => (
            <FadeDown key={p.name} delay={i * 0.07}>
              <div
                className={cn(
                  "flex h-full flex-col rounded-2xl border p-7 transition-all",
                  p.featured
                    ? "border-neutral-900 bg-neutral-900 text-white shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)]"
                    : "border-border bg-white hover:-translate-y-1 hover:shadow-[0_20px_50px_-24px_rgba(0,0,0,0.2)]"
                )}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold tracking-tight">
                    {p.name}
                  </h3>
                  {p.featured && (
                    <span className="rounded-full bg-white/15 px-2.5 py-1 text-xs font-medium">
                      Most popular
                    </span>
                  )}
                </div>

                <div className="mt-5 flex items-baseline gap-1.5">
                  <span className="text-4xl font-extrabold tracking-tighter-custom">
                    {p.fee}
                  </span>
                  {p.fee !== "Custom" && (
                    <span
                      className={cn(
                        "text-sm",
                        p.featured ? "text-white/60" : "text-neutral-500"
                      )}
                    >
                      per transfer
                    </span>
                  )}
                </div>

                <p
                  className={cn(
                    "mt-3 text-[15px] leading-relaxed",
                    p.featured ? "text-white/70" : "text-neutral-600"
                  )}
                >
                  {p.blurb}
                </p>

                <ul className="mt-6 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <Check
                        className={cn(
                          "mt-0.5 size-4 shrink-0",
                          p.featured ? "text-white" : "text-green-600"
                        )}
                      />
                      <span
                        className={
                          p.featured ? "text-white/90" : "text-neutral-700"
                        }
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => go("#cta")}
                  className={cn(
                    "mt-7 w-full cursor-pointer rounded-xl py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2",
                    p.featured
                      ? "bg-white text-neutral-900 hover:bg-neutral-100 focus-visible:ring-white/50"
                      : "bg-neutral-900 text-white hover:bg-neutral-800 focus-visible:ring-neutral-900/40"
                  )}
                >
                  {p.cta}
                </button>
              </div>
            </FadeDown>
          ))}
        </div>
      </div>
    </section>
  )
}
