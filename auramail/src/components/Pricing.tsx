import { Check } from "lucide-react"
import { Reveal } from "./Reveal"
import { Button } from "./ui/button"
import { PLANS } from "@/data"

const cardTone: Record<string, string> = {
  paper: "bg-white text-black",
  yellow: "bg-[var(--accent-yellow)] text-black",
  ink: "bg-black text-white",
}

export function Pricing() {
  return (
    <section id="pricing" className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
      <Reveal className="mb-12 max-w-3xl">
        <span className="inline-block border-[3px] border-black bg-black px-3 py-1 font-mono text-xs font-bold uppercase tracking-tight text-[var(--accent-yellow)]">
          // The deal
        </span>
        <h2 className="mt-5 font-display text-[clamp(2rem,6vw,4rem)] font-bold uppercase leading-[0.9] tracking-brutal">
          PRICING WITH
          <br />
          <span className="bg-[var(--accent-red)] px-2 text-white">NO ASTERISKS.</span>
        </h2>
        <p className="mt-5 max-w-xl font-mono text-base text-[var(--muted-foreground)]">
          Cancel anytime, one click. No retention calls. No dark patterns. The
          free tier is genuinely free.
        </p>
      </Reveal>

      <div className="grid items-start gap-6 lg:grid-cols-3">
        {PLANS.map((p, i) => {
          const dark = p.tone === "ink"
          return (
            <Reveal key={p.name} delay={i * 0.06}>
              <article
                className={`relative border-[3px] border-black p-7 shadow-brut ${
                  cardTone[p.tone]
                } ${p.featured ? "lg:-translate-y-4 lg:shadow-brut-lg" : ""}`}
              >
                {p.featured && (
                  <span className="absolute -top-4 left-6 -rotate-3 border-[3px] border-black bg-[var(--accent-blue)] px-3 py-1 font-mono text-xs font-bold uppercase tracking-tight text-white shadow-[3px_3px_0_0_#000]">
                    Most popular
                  </span>
                )}
                <h3 className="font-display text-2xl font-bold uppercase tracking-brutal">
                  {p.name}
                </h3>
                <p
                  className={`mt-1 font-mono text-sm ${
                    dark ? "text-white/70" : "text-[var(--muted-foreground)]"
                  }`}
                >
                  {p.blurb}
                </p>
                <div className="mt-5 flex items-end gap-1 border-b-[3px] border-current pb-5">
                  <span className="font-display text-5xl font-bold tracking-brutal">
                    {p.price}
                  </span>
                  <span className="mb-1 font-mono text-sm">{p.cadence}</span>
                </div>
                <ul className="mt-5 space-y-3">
                  {p.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 font-mono text-sm">
                      <span
                        className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center border-[2px] ${
                          dark
                            ? "border-[var(--accent-yellow)] bg-[var(--accent-yellow)] text-black"
                            : "border-black bg-[var(--accent-green)] text-black"
                        }`}
                      >
                        <Check className="size-3 stroke-[4]" />
                      </span>
                      {feat}
                    </li>
                  ))}
                </ul>
                <Button
                  className="mt-7 w-full"
                  variant={p.featured ? "primary" : dark ? "ink" : "default"}
                  asChild
                >
                  <a href="#download">{p.cta}</a>
                </Button>
              </article>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
