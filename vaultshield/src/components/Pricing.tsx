import { Check } from "lucide-react"
import { FadeUp } from "./FadeUp"
import { PLANS } from "@/data"
import { cn } from "@/lib/utils"

export function Pricing() {
  return (
    <section id="plans" className="relative bg-black py-24 sm:py-32">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <FadeUp className="text-center">
          <p className="mono text-xs uppercase tracking-[0.22em] text-neon-violet glow-violet">
            // Plans
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl text-[clamp(1.8rem,4.5vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.02em] text-ink">
            Security for everyone. Pricing without the fine print.
          </h2>
        </FadeUp>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <FadeUp key={p.name} delay={i * 0.08}>
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-3xl border p-7 transition-transform duration-300 hover:-translate-y-1",
                  p.featured
                    ? "border-neon-green/40 bg-oled-800 shadow-[0_0_50px_-20px_rgba(43,255,136,0.5)]"
                    : "border-oled-line bg-oled-900"
                )}
              >
                {p.featured && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-neon-green px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-black halo-green">
                    Most popular
                  </span>
                )}
                <h3 className="text-lg font-semibold text-ink">{p.name}</h3>
                <p className="mt-1 text-sm text-ink-mute">{p.tagline}</p>
                <div className="mt-6 flex items-end gap-1.5">
                  <span
                    className={cn(
                      "mono text-5xl font-bold",
                      p.featured ? "text-neon-green glow-green" : "text-ink"
                    )}
                  >
                    {p.price}
                  </span>
                  <span className="mb-1.5 text-sm text-ink-faint">
                    /{p.cadence}
                  </span>
                </div>

                <ul className="mt-7 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2.5 text-sm text-ink-soft"
                    >
                      <Check
                        className={cn(
                          "mt-0.5 h-4 w-4 shrink-0",
                          p.featured ? "text-neon-green" : "text-neon-cyan"
                        )}
                      />
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#install"
                  className={cn(
                    "mt-8 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition-all",
                    p.featured
                      ? "bg-neon-green text-black hover:scale-[1.02] halo-green"
                      : "border border-oled-line bg-oled-800 text-ink-soft hover:border-ink-faint hover:text-ink"
                  )}
                >
                  {p.cta}
                </a>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
