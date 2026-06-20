import { Check } from "lucide-react"
import { FadeUp } from "@/components/FadeUp"
import { SectionLabel } from "@/components/SectionLabel"
import { Button } from "@/components/ui/button"
import { PLANS } from "@/data"
import { cn } from "@/lib/utils"

export function Plans() {
  const go = () =>
    document.querySelector("#comms")?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="plans" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <FadeUp className="max-w-2xl">
          <SectionLabel index="04" title="ACCESS TIERS" />
          <h2 className="font-display text-3xl font-extrabold leading-tight text-ink sm:text-4xl lg:text-5xl">
            Clearance levels for every{" "}
            <span className="text-hud glow-text-soft">mission profile</span>.
          </h2>
        </FadeUp>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <FadeUp key={p.code} delay={i * 0.1} className="h-full">
              <article
                className={cn(
                  "hud-panel scanlines chamfer-lg relative flex h-full flex-col p-7 transition-all",
                  p.featured
                    ? "glow-box-strong border-hud/70"
                    : "hover:border-hud/40"
                )}
              >
                {p.featured && (
                  <span className="absolute -top-px right-6 -translate-y-1/2 bg-hud px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-void uppercase chamfer">
                    RECOMMENDED
                  </span>
                )}

                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center border border-hud/40 text-hud chamfer">
                    <p.icon className="size-5" />
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-ink-dim uppercase">
                    {p.code}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-extrabold tracking-wide text-ink uppercase">
                  {p.name}
                </h3>
                <p className="mt-2 font-body text-sm text-ink-dim">{p.tagline}</p>

                <div className="mt-6 flex items-end gap-1">
                  {p.price === "Custom" ? (
                    <span className="font-display text-4xl font-extrabold text-hud glow-text-soft">
                      CUSTOM
                    </span>
                  ) : (
                    <>
                      <span className="font-mono text-lg text-ink-dim">$</span>
                      <span className="font-display text-5xl font-extrabold text-ink">
                        {p.price}
                      </span>
                      <span className="mb-1.5 font-mono text-[11px] tracking-[0.18em] text-ink-dim uppercase">
                        /mo
                      </span>
                    </>
                  )}
                </div>

                <div className="my-6 hud-divider" />

                <ul className="flex flex-1 flex-col gap-3">
                  {p.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2.5 font-body text-sm text-ink"
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-hud" />
                      {f}
                    </li>
                  ))}
                </ul>

                <Button
                  className="mt-8 w-full"
                  variant={p.featured ? "default" : "outline"}
                  onClick={go}
                >
                  {p.price === "Custom" ? "Contact Command" : "Select Tier"}
                </Button>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
