import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Reveal, Magnetic } from "@/components/motion"
import { PLANS } from "@/data"
import { cn } from "@/lib/utils"

function go(href: string) {
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
}

export function Pricing() {
  return (
    <section id="pricing" className="relative scroll-mt-24 overflow-hidden py-24 sm:py-32">
      <div className="blob blob-cyan drift-c right-[-10%] top-[20%] h-[34vw] w-[34vw] opacity-40" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-4">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-violet">
            Pricing
          </span>
          <h2 className="font-display mt-4 text-balance text-4xl font-bold tracking-tight sm:text-5xl">
            Start free. <span className="text-gradient-static">Scale when it pays off.</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Every plan includes the visual builder and live observability. No
            seat traps, no surprise overage.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 110}>
              <div
                className={cn(
                  "lift relative flex h-full flex-col rounded-3xl border p-8",
                  p.featured
                    ? "grad-border bg-card/80 glow-violet"
                    : "border-white/10 bg-card/50"
                )}
              >
                {p.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full grad-fill px-4 py-1 text-xs font-semibold text-[#07060d]">
                    Most popular
                  </span>
                )}
                <h3 className="font-display text-lg font-semibold">{p.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.blurb}</p>
                <div className="mt-6 flex items-end gap-1">
                  <span className="font-display text-5xl font-bold tracking-tight">
                    {p.price}
                  </span>
                  <span className="mb-1.5 text-sm text-muted-foreground">{p.period}</span>
                </div>
                <ul className="mt-6 flex-1 space-y-3">
                  {p.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3 text-sm">
                      <span
                        className={cn(
                          "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full",
                          p.featured ? "grad-fill text-[#07060d]" : "bg-white/10 text-cyan"
                        )}
                      >
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                      <span className="text-muted-foreground">{feat}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  {p.featured ? (
                    <Magnetic strength={0.25} className="w-full">
                      <Button className="w-full" onClick={() => go("#contact")}>
                        {p.cta}
                      </Button>
                    </Magnetic>
                  ) : (
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => go("#contact")}
                    >
                      <span>{p.cta}</span>
                    </Button>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
