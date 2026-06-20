import { Check, Star } from "lucide-react"
import { PRICING } from "@/data"
import { Reveal } from "@/components/Reveal"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function Pricing() {
  const go = () =>
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })

  return (
    <section
      id="pricing"
      className="bg-[var(--color-surface-container-low)] px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <span className="inline-flex rounded-full bg-[var(--color-primary-container)] px-4 py-1.5 text-sm font-medium text-[var(--color-on-primary-container)]">
            Pricing
          </span>
          <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-extrabold tracking-tight text-[var(--color-on-background)] sm:text-4xl lg:text-5xl">
            Pay per machine. Scale per line.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-[var(--color-on-surface-variant)]">
            Hardware, control core, telemetry and support — one tonal price, no
            surprise integration bills.
          </p>
        </Reveal>

        <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-3">
          {PRICING.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.08} className="h-full">
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-[28px] p-8 transition-all duration-300",
                  p.featured
                    ? "bg-[var(--color-primary)] text-[var(--color-on-primary)] md3-elev-4 lg:-translate-y-3"
                    : "bg-[var(--color-surface-container-lowest)] text-[var(--color-on-surface)] md3-elev-1"
                )}
              >
                {p.featured && (
                  <span className="absolute right-6 top-6 inline-flex items-center gap-1.5 rounded-full bg-[var(--color-tertiary-container)] px-3 py-1 text-xs font-semibold text-[var(--color-on-tertiary-container)]">
                    <Star className="size-3.5 fill-current" />
                    Most chosen
                  </span>
                )}
                <h3
                  className={cn(
                    "text-xl font-bold",
                    p.featured
                      ? "text-[var(--color-on-primary)]"
                      : "text-[var(--color-on-surface)]"
                  )}
                >
                  {p.name}
                </h3>
                <p
                  className={cn(
                    "mt-1 text-sm",
                    p.featured
                      ? "text-[var(--color-on-primary)]/80"
                      : "text-[var(--color-on-surface-variant)]"
                  )}
                >
                  {p.note}
                </p>
                <div className="mt-6 flex items-baseline gap-1.5">
                  <span className="font-mono text-4xl font-bold tracking-tight">
                    {p.price}
                  </span>
                  <span
                    className={cn(
                      "text-sm",
                      p.featured
                        ? "text-[var(--color-on-primary)]/80"
                        : "text-[var(--color-on-surface-variant)]"
                    )}
                  >
                    {p.cadence}
                  </span>
                </div>

                <ul className="mt-7 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-[0.9375rem]">
                      <span
                        className={cn(
                          "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full",
                          p.featured
                            ? "bg-[var(--color-on-primary)]/20 text-[var(--color-on-primary)]"
                            : "bg-[var(--color-primary-container)] text-[var(--color-on-primary-container)]"
                        )}
                      >
                        <Check className="size-3.5" strokeWidth={3} />
                      </span>
                      <span
                        className={
                          p.featured
                            ? "text-[var(--color-on-primary)]/90"
                            : "text-[var(--color-on-surface-variant)]"
                        }
                      >
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  onClick={go}
                  size="lg"
                  variant={p.featured ? "tertiary" : "tonal"}
                  className="mt-8 w-full"
                >
                  {p.cta}
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
