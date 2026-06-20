import { Check } from "lucide-react"
import { Reveal } from "@/components/Reveal"
import { PRICING } from "@/data"
import { cn } from "@/lib/utils"

export function Pricing({ onContact }: { onContact: () => void }) {
  return (
    <section id="pricing" className="relative bg-[#070a14] py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="lx-aurora lx-aurora-1 absolute opacity-25" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal>
          <div className="text-center">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-white/45">
              Engagements
            </p>
            <h2 className="mx-auto max-w-3xl font-heading text-4xl text-white text-balance sm:text-6xl">
              Transparent pricing for serious brands.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white/65 text-pretty">
              Fixed-scope projects or an ongoing partnership. No surprises, no
              hourly games.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {PRICING.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 0.08} className="h-full">
              <div
                className={cn(
                  "flex h-full flex-col rounded-3xl p-8",
                  tier.featured
                    ? "liquid-glass-strong ring-1 ring-white/30"
                    : "liquid-glass"
                )}
              >
                {tier.featured && (
                  <span className="mb-4 inline-flex w-fit rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#05070d]">
                    Most popular
                  </span>
                )}
                <h3 className="font-heading text-3xl text-white">
                  {tier.name}
                </h3>
                <p className="mt-2 text-sm text-white/60">{tier.description}</p>
                <div className="mt-6 flex items-baseline gap-2">
                  <span className="font-heading text-5xl text-white">
                    {tier.price}
                  </span>
                  <span className="text-sm text-white/55">{tier.cadence}</span>
                </div>

                <ul className="mt-7 flex-1 space-y-3">
                  {tier.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-3 text-[15px] text-white/75"
                    >
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-white/15">
                        <Check className="size-3 text-white" />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={onContact}
                  className={cn(
                    "mt-8 inline-flex w-full cursor-pointer items-center justify-center rounded-full px-6 py-3.5 text-base font-medium transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60",
                    tier.featured
                      ? "bg-white text-[#05070d] hover:bg-white/90"
                      : "liquid-glass text-white"
                  )}
                >
                  {tier.cta}
                </button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
