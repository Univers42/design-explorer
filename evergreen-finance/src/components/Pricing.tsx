import { Check } from "lucide-react"
import { PLANS } from "@/data"
import { FadeUp } from "./FadeUp"
import { cn } from "@/lib/utils"

export function Pricing() {
  const scrollToReach = () =>
    document.querySelector("#reach")?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="pricing" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mb-14 text-center">
        <FadeUp>
          <p className="mb-3 inline-block rotate-1 border-[2.5px] border-marker bg-highlight px-3 py-1 font-mono-raw text-xs font-bold uppercase tracking-wider text-marker shadow-stamp">
            Pick your patch
          </p>
        </FadeUp>
        <FadeUp delay={0.1}>
          <h2 className="font-display text-4xl font-extrabold tracking-tight text-marker sm:text-5xl">
            Honest pricing.{" "}
            <span className="font-hand text-clay">priced honestly.</span>
          </h2>
        </FadeUp>
      </div>

      <div className="grid items-stretch gap-8 md:grid-cols-3">
        {PLANS.map((p, i) => (
          <FadeUp key={p.name} delay={i * 0.1} className="h-full">
            <div
              className={cn(
                "sketch-box flex h-full flex-col p-7",
                p.featured
                  ? "shadow-stamp-ink bg-ink text-paper"
                  : "shadow-stamp bg-paper text-marker",
                p.rot
              )}
            >
              {p.featured && (
                <span className="mb-4 inline-block w-fit -rotate-2 border-[2.5px] border-paper bg-highlight px-3 py-1 font-mono-raw text-[11px] font-bold uppercase tracking-wider text-marker">
                  ★ most picked
                </span>
              )}
              <h3
                className={cn(
                  "font-display text-2xl font-extrabold",
                  p.featured ? "text-paper" : "text-marker"
                )}
              >
                {p.name}
              </h3>
              <div className="mt-3 flex items-end gap-1">
                <span className="font-display text-5xl font-extrabold">
                  {p.price}
                </span>
                <span
                  className={cn(
                    "mb-2 font-mono-raw text-sm",
                    p.featured ? "text-paper/70" : "text-pencil"
                  )}
                >
                  {p.cadence}
                </span>
              </div>
              <p
                className={cn(
                  "mt-2 font-hand text-lg",
                  p.featured ? "text-highlight" : "text-clay"
                )}
              >
                {p.tagline}
              </p>

              <ul className="mt-6 flex flex-1 flex-col gap-3">
                {p.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2.5 font-mono-raw text-sm"
                  >
                    <span
                      className={cn(
                        "mt-0.5 grid size-5 shrink-0 place-items-center border-2",
                        p.featured
                          ? "border-paper bg-moss text-paper"
                          : "border-marker bg-highlight text-marker"
                      )}
                    >
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                    <span className={p.featured ? "text-paper/90" : "text-pencil"}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                onClick={scrollToReach}
                className={cn(
                  "raw-btn mt-7 border-[2.5px] px-5 py-3 font-mono-raw text-sm font-bold",
                  p.featured
                    ? "press border-paper bg-highlight text-marker"
                    : "press-ink border-marker bg-ink text-paper shadow-stamp"
                )}
              >
                {p.cta}
              </button>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}
