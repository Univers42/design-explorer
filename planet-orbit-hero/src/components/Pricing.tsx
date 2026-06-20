import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PRICING } from "@/data"
import { cn } from "@/lib/utils"

export function Pricing() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="pricing" className="relative mx-auto max-w-7xl px-5 py-24 sm:py-32">
      <div className="reveal mx-auto max-w-2xl text-center">
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
          Flight Plans
        </span>
        <h2 className="mt-4 text-balance text-4xl font-semibold tracking-tight text-cinema sm:text-5xl">
          Pick your altitude
        </h2>
        <p className="mt-4 text-pretty text-lg text-muted-foreground">
          From a single CubeSat to a planetary constellation. Scale up the moment
          your mission does.
        </p>
      </div>

      <div className="mt-14 grid items-stretch gap-5 lg:grid-cols-3">
        {PRICING.map((p) => (
          <div
            key={p.name}
            className={cn(
              "reveal relative flex flex-col rounded-3xl p-7 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
              p.featured
                ? "glass border-accent/40 shadow-[0_0_0_1px_rgba(94,106,210,0.35),0_30px_80px_-30px_rgba(94,106,210,0.55)] lg:-translate-y-3"
                : "glass hover:-translate-y-1"
            )}
          >
            {p.featured && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-3 py-1 text-xs font-medium text-white shadow-[0_0_18px_-2px_rgba(94,106,210,0.8)]">
                Most chosen
              </span>
            )}
            <h3 className="text-lg font-semibold tracking-tight text-foreground">
              {p.name}
            </h3>
            <p className="mt-1.5 text-sm text-muted-foreground">{p.blurb}</p>
            <div className="mt-5 flex items-baseline gap-1">
              <span className="text-4xl font-semibold tracking-tight text-foreground">
                {p.price}
              </span>
              {p.cadence && (
                <span className="text-sm text-muted-foreground">{p.cadence}</span>
              )}
            </div>

            <ul className="mt-6 space-y-3 text-sm">
              {p.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-foreground/85">
                  <Check className="mt-0.5 size-4 shrink-0 text-accent-3" />
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-7 pt-2">
              <Button
                variant={p.featured ? "default" : "glass"}
                className="w-full"
                onClick={() => go("#contact")}
              >
                {p.cta}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
