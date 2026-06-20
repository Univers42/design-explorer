import { Check, Sparkles } from "lucide-react"
import { plans } from "@/data"
import { Reveal } from "./Reveal"
import { cn } from "@/lib/utils"

const tickMap = {
  pink: "text-[#ff69b4]",
  cyan: "text-[#00ffff]",
  purple: "text-[#c77dff]",
}

export function Pricing() {
  const scrollToWaitlist = () =>
    document.querySelector("#waitlist")?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="pricing" className="relative mx-auto max-w-6xl px-4 py-24">
      <Reveal className="mx-auto mb-14 max-w-2xl text-center">
        <span className="y2k-pill mb-5">✦ Pricing</span>
        <h2
          className="text-balance text-4xl font-black tracking-tight sm:text-5xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          <span className="chrome-text">Pick your</span>{" "}
          <span className="holo-text">plan</span>
        </h2>
        <p className="mt-4 text-white/70">
          Waitlist members lock in founder pricing — for life. No chrome cages.
        </p>
      </Reveal>

      <div className="grid items-stretch gap-6 lg:grid-cols-3">
        {plans.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.08} className="h-full">
            <div
              className={cn(
                "chrome-panel relative flex h-full flex-col rounded-3xl p-7",
                p.featured &&
                  "lg:-translate-y-3 shadow-[0_24px_70px_-20px_rgba(255,46,154,0.6)]"
              )}
            >
              {p.featured && (
                <span className="y2k-pill absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-b from-white via-[#ff8ad0] to-[#ff2e9a] text-[#3a0030]">
                  <Sparkles className="h-3.5 w-3.5" /> Most popular
                </span>
              )}
              <h3
                className="text-xl font-bold text-white"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {p.name}
              </h3>
              <p className="mt-1 text-sm text-white/65">{p.blurb}</p>
              <div className="mt-5 flex items-baseline gap-1">
                <span
                  className="text-4xl font-black holo-text"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {p.price}
                </span>
                {p.cadence && (
                  <span className="text-sm text-white/55">{p.cadence}</span>
                )}
              </div>

              <ul className="mt-6 flex-1 space-y-3">
                {p.perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-2.5 text-sm text-white/80">
                    <Check className={cn("mt-0.5 h-4 w-4 shrink-0", tickMap[p.accent])} strokeWidth={3} />
                    {perk}
                  </li>
                ))}
              </ul>

              <button
                onClick={scrollToWaitlist}
                className={cn(
                  "mt-7 h-12 w-full text-sm",
                  p.featured ? "y2k-btn" : p.accent === "cyan" ? "y2k-btn y2k-btn-cyan" : "y2k-btn y2k-btn-chrome"
                )}
              >
                {p.cta}
              </button>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
