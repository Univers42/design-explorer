import { Check, ChevronRight } from "lucide-react"
import { Reveal } from "./Reveal"
import { plans } from "@/data"
import { cn } from "@/lib/utils"

export function Pricing() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }
  return (
    <section id="pricing" className="bg-[#f7f5f1] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#ef4d23]/20 bg-[#fff1ec] px-3 py-1 text-[12px] font-medium text-[#ef4d23]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ef4d23]" />
              Simple pricing
            </span>
            <h2
              className="mt-5 text-balance text-neutral-900"
              style={{
                fontSize: "clamp(28px, 5vw, 46px)",
                lineHeight: 1.08,
                fontWeight: 500,
                letterSpacing: "-0.02em",
              }}
            >
              Pricing that scales with your{" "}
              <span className="font-serif-italic">agency</span>
            </h2>
            <p className="mt-4 text-[15px] text-neutral-600">
              Every plan includes monitoring, CRM and reporting. No per-report
              fees, ever.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:mt-16 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.06}>
              <div
                className={cn(
                  "feature-card flex h-full flex-col rounded-3xl border p-7",
                  plan.featured
                    ? "border-[#ef4d23] bg-[#0b0f1a] text-white shadow-xl"
                    : "border-neutral-200 bg-white"
                )}
              >
                {plan.featured && (
                  <span className="mb-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#ef4d23] px-3 py-1 text-[11px] font-medium text-white">
                    Most popular
                  </span>
                )}
                <h3
                  className={cn(
                    "text-[18px] font-semibold",
                    plan.featured ? "text-white" : "text-neutral-900"
                  )}
                >
                  {plan.name}
                </h3>
                <p
                  className={cn(
                    "mt-1 text-[13px]",
                    plan.featured ? "text-neutral-300" : "text-neutral-500"
                  )}
                >
                  {plan.blurb}
                </p>
                <div className="mt-5 flex items-end gap-1">
                  <span
                    className={cn(
                      "text-[40px] font-semibold leading-none tracking-tight",
                      plan.featured ? "text-white" : "text-neutral-900"
                    )}
                  >
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span
                      className={cn(
                        "pb-1 text-[13px]",
                        plan.featured ? "text-neutral-400" : "text-neutral-500"
                      )}
                    >
                      {plan.period}
                    </span>
                  )}
                </div>

                <ul className="mt-6 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <span
                        className={cn(
                          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                          plan.featured
                            ? "bg-[#ef4d23] text-white"
                            : "bg-[#fff1ec] text-[#ef4d23]"
                        )}
                      >
                        <Check className="h-3 w-3" />
                      </span>
                      <span
                        className={cn(
                          "text-[14px]",
                          plan.featured ? "text-neutral-200" : "text-neutral-700"
                        )}
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => scrollTo("#early-access")}
                  className={cn(
                    "group mt-7 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full py-3 text-[14px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ef4d23]/40 focus-visible:ring-offset-2",
                    plan.featured
                      ? "bg-[#ef4d23] text-white hover:bg-[#d8421b]"
                      : "bg-[#0b0f1a] text-white hover:bg-black"
                  )}
                >
                  {plan.cta}
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
