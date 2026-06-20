import { Check } from "lucide-react"
import { PLANS } from "@/data"
import { Reveal } from "./Reveal"
import { cn } from "@/lib/utils"

export function Pricing() {
  return (
    <section id="pricing" className="bg-[#FDFDFD] py-24 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="max-w-2xl mx-auto text-center">
            <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#7c3aed] bg-[#f3ecff] rounded-md">
              Pricing
            </span>
            <h2 className="mt-5 text-3xl md:text-5xl font-semibold tracking-tight text-[#141414]">
              Simple, flat pricing.
            </h2>
            <p className="mt-4 text-lg text-gray-500">
              Start free. Upgrade when your ideas outgrow the page.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08}>
              <div
                className={cn(
                  "relative h-full rounded-2xl p-8 flex flex-col flat-trans",
                  p.featured
                    ? "bg-[#2563EB] text-white"
                    : "bg-white border border-black/[0.08] text-[#141414]"
                )}
              >
                {p.featured && (
                  <span className="absolute -top-3 left-8 px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#141414] bg-[#FFF188] rounded-md">
                    Most popular
                  </span>
                )}
                <h3
                  className={cn(
                    "text-lg font-semibold",
                    p.featured ? "text-white" : "text-[#141414]"
                  )}
                >
                  {p.name}
                </h3>
                <p
                  className={cn(
                    "mt-1 text-sm",
                    p.featured ? "text-blue-100" : "text-gray-500"
                  )}
                >
                  {p.tagline}
                </p>
                <div className="mt-6 flex items-end gap-2">
                  <span className="text-5xl font-bold tracking-tight">
                    {p.price}
                  </span>
                  <span
                    className={cn(
                      "pb-1.5 text-sm",
                      p.featured ? "text-blue-100" : "text-gray-400"
                    )}
                  >
                    {p.cadence}
                  </span>
                </div>

                <ul className="mt-7 space-y-3 flex-1">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-[15px]">
                      <span
                        className="grid place-items-center w-5 h-5 rounded-md shrink-0 mt-0.5"
                        style={{
                          backgroundColor: p.featured ? "#ffffff" : p.color,
                        }}
                      >
                        <Check
                          className="w-3.5 h-3.5"
                          strokeWidth={3}
                          style={{ color: p.featured ? "#2563eb" : "#ffffff" }}
                        />
                      </span>
                      <span
                        className={p.featured ? "text-blue-50" : "text-gray-600"}
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#cta"
                  className={cn(
                    "mt-8 inline-flex items-center justify-center py-3 text-sm font-medium rounded-xl flat-trans cursor-pointer",
                    p.featured
                      ? "bg-white text-[#2563EB] hover:bg-blue-50"
                      : "bg-[#141414] text-white hover:bg-black"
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
