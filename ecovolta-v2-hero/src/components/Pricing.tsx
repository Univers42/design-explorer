import { useState } from "react"
import { Check } from "lucide-react"
import { PLANS } from "@/data"
import { SectionHeading } from "./SectionHeading"
import { Reveal } from "./Reveal"
import { TapButton } from "./TapButton"
import { cn } from "@/lib/utils"

export function Pricing() {
  const [yearly, setYearly] = useState(true)

  return (
    <section id="pricing" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-[1110px] px-6">
        <SectionHeading
          eyebrow="Pricing"
          title="Start free, scale when"
          accent="the pipeline does."
        />

        {/* animated billing toggle */}
        <Reveal>
          <div className="mt-8 flex items-center justify-center gap-3">
            <span
              className={cn(
                "text-sm transition-colors duration-150",
                !yearly ? "text-ink" : "text-muted"
              )}
              style={{ fontFamily: "var(--font-sans)", fontWeight: 500 }}
            >
              Monthly
            </span>
            <button
              role="switch"
              aria-checked={yearly}
              aria-label="Toggle yearly billing"
              onClick={() => setYearly((v) => !v)}
              className={cn(
                "relative h-7 w-12 cursor-pointer rounded-full border transition-colors duration-150 active:scale-95",
                yearly ? "border-accent bg-accent" : "border-line-strong bg-bg"
              )}
            >
              <span
                className="absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-white shadow transition-all duration-200"
                style={{
                  left: yearly ? "calc(100% - 22px)" : "2px",
                  transitionTimingFunction: "var(--ease-snap)",
                }}
              />
            </button>
            <span
              className={cn(
                "text-sm transition-colors duration-150",
                yearly ? "text-ink" : "text-muted"
              )}
              style={{ fontFamily: "var(--font-sans)", fontWeight: 500 }}
            >
              Yearly
            </span>
            <span className="rounded-full bg-[rgba(34,197,94,0.14)] px-2 py-0.5 text-xs font-medium text-[var(--color-success)]">
              save 20%
            </span>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {PLANS.map((p, i) => {
            const price = yearly ? p.yearly : p.monthly
            return (
              <Reveal delay={i * 80} key={p.name}>
                <div
                  className={cn(
                    "tactile relative flex h-full flex-col rounded-3xl border p-6 backdrop-blur-sm",
                    p.highlight
                      ? "border-accent/50 bg-white shadow-[0_24px_70px_rgba(54,140,251,0.16)]"
                      : "border-line bg-white/70 hover:border-line-strong hover:shadow-[0_18px_40px_rgba(16,24,32,0.1)]"
                  )}
                >
                  {p.highlight && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-accent to-[var(--color-accent-2)] px-3 py-1 text-xs font-semibold text-white shadow">
                      Most popular
                    </span>
                  )}
                  <h3
                    className="text-lg text-ink"
                    style={{ fontFamily: "var(--font-sans)", fontWeight: 600 }}
                  >
                    {p.name}
                  </h3>
                  <p className="mt-1 text-sm text-ink-soft/70" style={{ fontFamily: "var(--font-sans)" }}>
                    {p.blurb}
                  </p>
                  <div className="mt-5 flex items-end gap-1">
                    <span
                      key={price}
                      className="pop-in text-4xl text-ink"
                      style={{ fontFamily: "var(--font-serif)" }}
                    >
                      ${price}
                    </span>
                    <span className="mb-1 text-sm text-muted">/mo</span>
                  </div>
                  <ul className="mt-5 flex flex-1 flex-col gap-2.5">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-ink-soft">
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[rgba(34,197,94,0.14)]">
                          <Check className="size-3 text-[var(--color-success)]" />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <TapButton
                    onClick={() =>
                      document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
                    }
                    className={cn(
                      "mt-6 flex h-12 w-full items-center justify-center rounded-xl text-[15px]",
                      p.highlight ? "btn-dark" : "btn-light"
                    )}
                    style={{ fontFamily: "var(--font-ui)", fontWeight: 500 }}
                  >
                    {p.cta}
                  </TapButton>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
