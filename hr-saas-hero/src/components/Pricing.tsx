import { PRICING } from "@/data"
import { Reveal } from "./Reveal"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

export function Pricing() {
  const go = () =>
    document.querySelector("#cta")?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="pricing" className="mx-auto max-w-[1200px] px-5 py-28 sm:px-8 sm:py-40">
      <Reveal>
        <p className="label-kicker text-ink-soft/55">Pricing</p>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="type-giant mt-6 max-w-[15ch]">
          Honest{" "}
          <span className="serif-italic" style={{ fontSize: "1.15em" }}>
            pricing
          </span>
          .
        </h2>
      </Reveal>

      <div className="mt-16 grid gap-5 lg:grid-cols-3">
        {PRICING.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.07}>
            <article
              className={cn(
                "flex h-full flex-col rounded-[28px] p-8 transition-transform duration-500 hover:-translate-y-1",
                p.featured
                  ? "bg-ink text-paper shadow-lift"
                  : "border border-line bg-paper-2"
              )}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">{p.name}</h3>
                {p.featured && (
                  <span className="rounded-pill bg-accent px-3 py-1 text-[0.7rem] font-bold tracking-wide text-accent-ink">
                    POPULAR
                  </span>
                )}
              </div>

              <div className="mt-6 flex items-end gap-2">
                <span
                  className="text-[clamp(2.75rem,6vw,4rem)] font-medium leading-none"
                  style={{ letterSpacing: "-0.05em" }}
                >
                  {p.price}
                </span>
                <span
                  className={cn(
                    "mb-2 text-sm",
                    p.featured ? "text-paper/55" : "text-ink-soft/60"
                  )}
                >
                  {p.cadence}
                </span>
              </div>

              <p
                className={cn(
                  "mt-3 text-[0.95rem]",
                  p.featured ? "text-paper/65" : "text-ink-soft/70"
                )}
              >
                {p.blurb}
              </p>

              <ul className="mt-8 flex flex-1 flex-col gap-3.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-[0.95rem]">
                    <span
                      className={cn(
                        "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full",
                        p.featured ? "bg-accent text-accent-ink" : "bg-ink text-paper"
                      )}
                    >
                      <Check className="size-3" />
                    </span>
                    <span className={p.featured ? "text-paper/85" : ""}>{f}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={go}
                className={cn(
                  "mt-10 w-full cursor-pointer rounded-pill px-6 py-3.5 text-[0.95rem] font-medium transition-transform duration-300 hover:-translate-y-0.5",
                  p.featured
                    ? "btn-accent"
                    : "btn-gloss"
                )}
              >
                {p.cta}
              </button>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
