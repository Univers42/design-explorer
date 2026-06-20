import { Check } from "lucide-react"
import { Reveal } from "@/components/Reveal"
import { ENGAGEMENTS } from "@/data"
import { cn } from "@/lib/utils"

export function Engagements() {
  return (
    <section id="engagements" className="relative border-t border-white/10 py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-16 max-w-2xl">
          <Reveal>
            <p className="mb-6 flex items-center gap-3 text-xs tracking-[0.4em] text-brass uppercase">
              <span className="h-px w-10 bg-brass/60" />
              Engagements
            </p>
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] leading-[1.05] text-balance text-bone">
              Three ways to work with the studio.
            </h2>
          </Reveal>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {ENGAGEMENTS.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 0.08} className="h-full">
              <div
                className={cn(
                  "flex h-full flex-col rounded-lg border p-8 transition-all duration-500",
                  tier.featured
                    ? "border-brass/50 bg-gradient-to-b from-[#1a140c] to-[#0e0c0a] shadow-[0_30px_80px_-30px_rgba(201,163,107,0.35)]"
                    : "border-white/10 bg-[#13100d] hover:border-white/25"
                )}
              >
                {tier.featured && (
                  <span className="mb-5 inline-flex w-fit items-center rounded-full border border-brass/50 bg-brass/10 px-3 py-1 text-[10px] tracking-[0.25em] text-brass uppercase">
                    Most chosen
                  </span>
                )}
                <h3 className="font-display text-2xl text-bone">{tier.name}</h3>
                <p className="mt-2 text-sm text-bone/55">{tier.tagline}</p>

                <div className="mt-6 flex items-baseline gap-2">
                  <span className="font-display text-4xl text-bone">
                    {tier.price}
                  </span>
                  <span className="text-sm text-bone/45">{tier.cadence}</span>
                </div>

                <ul className="mt-8 flex-1 space-y-3.5">
                  {tier.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-3 text-sm text-bone/75"
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-brass" />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className={cn(
                    "mt-8 inline-flex h-11 cursor-pointer items-center justify-center rounded-sm text-sm font-medium tracking-wide transition-all focus-visible:ring-2 focus-visible:ring-brass focus-visible:ring-offset-2 focus-visible:ring-offset-[#0e0c0a] focus-visible:outline-none",
                    tier.featured
                      ? "bg-brass text-ink hover:bg-brass-soft"
                      : "border border-white/20 text-bone hover:border-brass/60 hover:text-brass"
                  )}
                >
                  {tier.cta}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
