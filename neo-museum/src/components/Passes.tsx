import { Check, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { passes } from "@/data"
import { Reveal } from "@/components/Reveal"
import { cn } from "@/lib/utils"

const accents: Record<string, { ring: string; text: string; glow: string }> = {
  cyan: { ring: "rgba(25,227,255,0.5)", text: "#19e3ff", glow: "rgba(25,227,255,0.25)" },
  pink: { ring: "rgba(255,46,151,0.65)", text: "#ff2e97", glow: "rgba(255,46,151,0.35)" },
  violet: { ring: "rgba(138,77,255,0.55)", text: "#a87bff", glow: "rgba(138,77,255,0.3)" },
}

export function Passes() {
  const go = () =>
    document.querySelector("#book")?.scrollIntoView({ behavior: "smooth" })

  return (
    <section
      id="passes"
      className="relative border-t border-[rgba(138,77,255,0.25)] py-24 md:py-32"
    >
      <div className="tech-grid pointer-events-none absolute inset-0 opacity-30" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-hud text-xs uppercase tracking-[0.35em] text-[#19e3ff]">
              ▚ ENTRY PASSES
            </p>
            <h2 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-tight md:text-6xl">
              Choose your <span className="neon-pink">uplink</span>
            </h2>
            <p className="mt-4 font-body text-base text-[#9b93cf]">
              Single transmission, all-year access, or fund the future-past.
              Every pass opens all five chapters.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {passes.map((p, i) => {
            const a = accents[p.accent]
            return (
              <Reveal key={p.name} delay={i * 0.1} className="h-full">
                <div
                  className={cn(
                    "relative flex h-full flex-col p-7 transition-transform duration-300 hover:-translate-y-1",
                    p.highlight
                      ? "bg-[rgba(18,9,45,0.95)]"
                      : "bg-[rgba(9,5,28,0.85)]"
                  )}
                  style={{
                    border: `1px solid ${a.ring}`,
                    boxShadow: p.highlight
                      ? `0 0 36px ${a.glow}, inset 0 0 30px ${a.glow}`
                      : `0 0 16px ${a.glow}`,
                  }}
                >
                  {p.highlight && (
                    <span className="absolute -top-3 left-1/2 flex -translate-x-1/2 items-center gap-1 border border-[#ff89c6] bg-[#ff2e97] px-3 py-1 font-hud text-[10px] uppercase tracking-[0.2em] text-[#0a0420] shadow-[0_0_18px_rgba(255,46,151,0.6)]">
                      <Zap className="size-3" /> Most popular
                    </span>
                  )}
                  <h3
                    className="font-hud text-sm uppercase tracking-[0.25em]"
                    style={{ color: a.text }}
                  >
                    {p.name}
                  </h3>
                  <p className="mt-2 font-body text-sm text-[#9b93cf]">{p.desc}</p>

                  <div className="mt-6 flex items-end gap-1">
                    <span className="font-hud text-lg text-[#9b93cf]">$</span>
                    <span className="font-display text-5xl font-black text-chrome">
                      {p.price}
                    </span>
                    <span className="mb-1 font-hud text-xs uppercase tracking-wide text-[#7d76b3]">
                      {p.cadence}
                    </span>
                  </div>

                  <div
                    className="my-6 h-px w-full"
                    style={{ background: `linear-gradient(90deg, ${a.ring}, transparent)` }}
                  />

                  <ul className="flex flex-1 flex-col gap-3">
                    {p.perks.map((perk) => (
                      <li
                        key={perk}
                        className="flex items-start gap-3 font-body text-sm text-[#cfc8ff]"
                      >
                        <Check
                          className="mt-0.5 size-4 shrink-0"
                          style={{ color: a.text }}
                        />
                        {perk}
                      </li>
                    ))}
                  </ul>

                  <Button
                    onClick={go}
                    variant={p.highlight ? "default" : "outline"}
                    className="mt-7 w-full"
                  >
                    {p.cta}
                  </Button>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
