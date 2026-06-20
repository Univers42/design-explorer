import { useState } from "react"
import { Check, ArrowUpRight } from "lucide-react"
import { FadeUp } from "./FadeUp"
import { cn } from "@/lib/utils"

type Plan = {
  name: string
  tagline: string
  monthly: number
  project: number
  features: string[]
  featured?: boolean
}

const PLANS: Plan[] = [
  {
    name: "Spark",
    tagline: "For a focused, single deliverable.",
    monthly: 3500,
    project: 9000,
    features: [
      "Logo & core wordmark",
      "Mini brand guideline",
      "2 concept directions",
      "2 revision rounds",
      "Source files handoff",
    ],
  },
  {
    name: "Forge",
    tagline: "A full identity, end to end.",
    monthly: 7500,
    project: 22000,
    featured: true,
    features: [
      "Everything in Spark",
      "Full visual system",
      "Motion brand kit",
      "Type & color systems",
      "Unlimited revisions",
      "8-week dedicated sprint",
    ],
  },
  {
    name: "Inferno",
    tagline: "Embedded studio partnership.",
    monthly: 14000,
    project: 0,
    features: [
      "Everything in Forge",
      "Dedicated design pod",
      "Web design & build",
      "Quarterly campaigns",
      "Priority Slack channel",
      "Ongoing art direction",
    ],
  },
]

export function Pricing() {
  const [annual, setAnnual] = useState(false)

  return (
    <section id="pricing" className="relative bg-[#0b0b0b] py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <FadeUp className="mb-12 flex flex-col items-start gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-ember">
              Engagements
            </span>
            <h2 className="mt-4 text-4xl font-[900] uppercase leading-[0.95] tracking-tighter text-white md:text-6xl">
              Pick your burn.
            </h2>
          </div>

          {/* Billing toggle */}
          <div className="inline-flex items-center gap-3 rounded-sm border border-white/10 bg-black p-1">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={cn(
                "cursor-pointer rounded-sm px-4 py-2 text-[11px] font-bold uppercase tracking-widest transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/60",
                !annual ? "bg-ember text-primary-foreground" : "text-white/60 hover:text-white"
              )}
              aria-pressed={!annual}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={cn(
                "cursor-pointer rounded-sm px-4 py-2 text-[11px] font-bold uppercase tracking-widest transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/60",
                annual ? "bg-ember text-primary-foreground" : "text-white/60 hover:text-white"
              )}
              aria-pressed={annual}
            >
              Per project
            </button>
          </div>
        </FadeUp>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {PLANS.map((p, i) => {
            const price = annual ? p.project : p.monthly
            const isProjectOnly = annual && p.project === 0
            return (
              <FadeUp key={p.name} delay={i * 0.08} className="h-full">
                <div
                  className={cn(
                    "flex h-full flex-col rounded-sm border p-8 transition-colors",
                    p.featured
                      ? "border-ember/60 bg-gradient-to-b from-[#1a0d05] to-card shadow-[0_0_60px_-20px_rgba(255,94,26,0.6)]"
                      : "border-white/10 bg-card hover:border-white/20"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-[900] uppercase tracking-tight text-white">
                      {p.name}
                    </h3>
                    {p.featured && (
                      <span className="rounded-sm bg-ember px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest text-primary-foreground">
                        Most chosen
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {p.tagline}
                  </p>

                  <div className="mt-6 flex items-end gap-1">
                    {isProjectOnly ? (
                      <span className="text-3xl font-[900] tracking-tight text-white">
                        Let's talk
                      </span>
                    ) : (
                      <>
                        <span className="text-4xl font-[900] tracking-tight text-white md:text-5xl">
                          ${price.toLocaleString()}
                        </span>
                        <span className="mb-1.5 text-xs font-bold uppercase tracking-widest text-muted-foreground">
                          {annual ? "/project" : "/mo"}
                        </span>
                      </>
                    )}
                  </div>

                  <ul className="mt-7 flex flex-grow flex-col gap-3">
                    {p.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2.5 text-sm text-white/80"
                      >
                        <Check className="mt-0.5 size-4 shrink-0 text-ember" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className={cn(
                      "group mt-8 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-sm px-5 py-3 text-[11px] font-bold uppercase tracking-[0.18em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40",
                      p.featured
                        ? "bg-ember text-primary-foreground hover:bg-amber"
                        : "border border-white/20 text-white hover:bg-white hover:text-black"
                    )}
                  >
                    Choose {p.name}
                    <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </FadeUp>
            )
          })}
        </div>
      </div>
    </section>
  )
}
