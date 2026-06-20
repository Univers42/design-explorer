import { Check } from "lucide-react"
import { Button } from "./ui/button"
import { cn } from "@/lib/utils"

const PLANS = [
  {
    name: "Solo",
    price: "$0",
    cadence: "/forever",
    blurb: "A personal spatial desk to find your flow.",
    features: ["1 spatial room", "Up to 12 panes", "Gesture + gaze focus", "Local sync"],
    cta: "Start free",
    variant: "glass" as const,
    featured: false,
  },
  {
    name: "Pro",
    price: "$14",
    cadence: "/mo",
    blurb: "Unlimited depth for makers who live on their desk.",
    features: [
      "Unlimited rooms & panes",
      "Cloud sync across devices",
      "Ambient assistant",
      "Shared spatial rooms",
      "End-to-end encryption",
    ],
    cta: "Launch Pro",
    variant: "accent" as const,
    featured: true,
  },
  {
    name: "Team",
    price: "$29",
    cadence: "/seat",
    blurb: "Bring your whole crew into the same room.",
    features: ["Everything in Pro", "Live presence panes", "Admin & SSO", "Priority support"],
    cta: "Talk to us",
    variant: "glass" as const,
    featured: false,
  },
]

export function Pricing() {
  const scrollToSignup = () =>
    document.querySelector("#signup")?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="pricing" className="relative px-4 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Pricing that <span className="text-spatial">floats with you</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Start free, scale when your desk gets crowded. Cancel any time.
          </p>
        </div>

        <div className="mt-14 grid items-stretch gap-5 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                "gaze spatial-window relative flex flex-col rounded-3xl p-7",
                plan.featured &&
                  "ring-1 ring-[var(--accent-blue)]/60 shadow-[0_40px_120px_rgba(76,141,255,0.25)] lg:-translate-y-3 lg:scale-[1.02]"
              )}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-pill bg-[var(--accent-blue)] px-3 py-1 text-xs font-semibold text-white shadow-[0_8px_24px_rgba(76,141,255,0.45)]">
                  Most popular
                </span>
              )}
              <h3 className="text-lg font-semibold tracking-tight">{plan.name}</h3>
              <div className="mt-3 flex items-end gap-1">
                <span className="text-4xl font-semibold tracking-tight">
                  {plan.price}
                </span>
                <span className="pb-1 text-sm text-muted-foreground">
                  {plan.cadence}
                </span>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">{plan.blurb}</p>

              <ul className="mt-6 flex flex-1 flex-col gap-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-white/10 text-[var(--accent-cyan)]">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    <span className="text-foreground/85">{f}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.variant}
                className="mt-7 w-full"
                onClick={scrollToSignup}
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
