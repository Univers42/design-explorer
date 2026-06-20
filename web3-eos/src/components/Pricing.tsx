import { Check } from "lucide-react"
import { tiers } from "@/data"
import { FadeUp } from "./FadeUp"
import { PillButton } from "./PillButton"
import { cn } from "@/lib/utils"

export function Pricing() {
  return (
    <section id="pricing" className="relative mx-auto max-w-[1200px] px-6 py-24 md:px-10">
      <FadeUp className="mx-auto max-w-2xl text-center">
        <p className="font-mono text-xl uppercase tracking-[0.3em] text-[var(--color-vapor-mint)]">
          {"// pricing"}
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold text-chrome md:text-5xl">
          Scale at the speed of you
        </h2>
        <p className="mt-4 text-white/65">
          Start free, then grow into a plan that flexes with your throughput. No
          gas anxiety, no surprises.
        </p>
      </FadeUp>

      <div className="mt-14 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
        {tiers.map((t, i) => (
          <FadeUp key={t.name} delay={i * 0.08} className="h-full">
            <div
              className={cn(
                "vapor-card relative flex h-full flex-col p-8",
                t.featured &&
                  "border-[var(--color-vapor-pink)] shadow-[0_0_0_1px_rgba(255,113,206,0.4),0_24px_60px_-18px_rgba(255,113,206,0.55)]"
              )}
            >
              {t.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-[var(--color-vapor-pink)] to-[var(--color-vapor-purple)] px-4 py-1 font-mono text-base uppercase tracking-widest text-[#0a0014]">
                  Most popular
                </span>
              )}
              <h3 className="font-display text-xl font-semibold text-white">
                {t.name}
              </h3>
              <p className="mt-2 text-sm text-white/55">{t.blurb}</p>
              <div className="mt-6 flex items-end gap-1">
                <span className="font-display text-4xl font-extrabold text-sunset">
                  {t.price}
                </span>
                {t.period && (
                  <span className="mb-1 text-sm text-white/50">{t.period}</span>
                )}
              </div>
              <ul className="mt-6 flex flex-1 flex-col gap-3">
                {t.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-white/75">
                    <Check className="h-4 w-4 shrink-0 text-[var(--color-vapor-mint)]" />
                    {f}
                  </li>
                ))}
              </ul>
              <PillButton
                href="#waitlist"
                tone={t.featured ? "light" : "dark"}
                className="mt-8 w-full"
              >
                {t.cta}
              </PillButton>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}
