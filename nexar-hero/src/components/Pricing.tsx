import { Check } from "lucide-react"
import { cn } from "@/lib/utils"
import { PRICING } from "@/data"

export function Pricing() {
  const scrollContact = () =>
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="pricing" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#36e0d2]">
            Pricing
          </span>
          <h2 className="mt-3 text-balance font-serif-display text-4xl text-white sm:text-5xl">
            Clarity at every size
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-white/70">
            Start free, scale when your crew does. No surprises, no hidden glass
            ceilings.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {PRICING.map((p) => (
            <div
              key={p.name}
              className={cn(
                "relative flex flex-col rounded-3xl p-7",
                p.highlighted
                  ? "glass-strong glass-tint-iris ring-1 ring-white/40 lg:-translate-y-3"
                  : "glass"
              )}
            >
              {p.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0b1020]">
                  Most loved
                </span>
              )}
              <h3 className="text-lg font-semibold text-white">{p.name}</h3>
              <p className="mt-1 text-sm text-white/65">{p.blurb}</p>
              <div className="mt-5 flex items-end gap-1">
                <span className="font-serif-display text-5xl text-white">{p.price}</span>
                <span className="mb-1.5 text-sm text-white/60">{p.period}</span>
              </div>

              <ul className="mt-6 flex-1 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm text-white/85">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#36e0d2]/20 text-[#36e0d2]">
                      <Check className="h-3 w-3" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <button
                onClick={scrollContact}
                className={cn(
                  "glass-sheen mt-7 cursor-pointer rounded-full px-5 py-3 text-sm font-semibold transition-transform hover:scale-[1.03]",
                  p.highlighted
                    ? "bg-white text-[#0b1020] shadow-lg"
                    : "bg-white/12 text-white hover:bg-white/20"
                )}
              >
                {p.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
