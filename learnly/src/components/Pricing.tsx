import { Check } from "lucide-react"
import { Reveal } from "@/components/Reveal"
import { Button } from "@/components/ui/button"
import { plans } from "@/data"
import { cn } from "@/lib/utils"

function go(href: string) {
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
}

export function Pricing() {
  return (
    <section id="plans" className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="chapter-label text-primary">Choose your edition</p>
          <h2 className="narrative-xl mt-4 text-[clamp(2rem,4.5vw,3.4rem)]">
            Pick where your <span className="italic text-primary">story</span> begins.
          </h2>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-ink-soft">
            Start free, finish anywhere. Cancel between chapters — your place is
            always saved.
          </p>
        </Reveal>

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.1} from="up" className="h-full">
              <div
                className={cn(
                  "relative flex h-full flex-col rounded-[1.75rem] border p-7 transition-all duration-500",
                  p.highlight
                    ? "border-transparent bg-gradient-to-br from-twilight to-twilight-2 text-paper shadow-[0_44px_90px_-44px_rgba(42,33,24,0.7)] lg:-translate-y-3"
                    : "border-paper-edge bg-card text-foreground hover:-translate-y-1 hover:shadow-[0_30px_60px_-44px_rgba(42,33,24,0.5)]"
                )}
              >
                {p.highlight && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-ember px-4 py-1 text-xs font-bold uppercase tracking-wider text-accent-foreground shadow-md">
                    Most loved
                  </span>
                )}

                <p
                  className={cn(
                    "chapter-label",
                    p.highlight ? "text-ember" : "text-primary"
                  )}
                >
                  {p.name}
                </p>

                <div className="mt-4 flex items-baseline gap-1">
                  <span className="font-display text-5xl font-700">{p.price}</span>
                  <span
                    className={cn(
                      "text-sm",
                      p.highlight ? "text-paper/60" : "text-ink-soft"
                    )}
                  >
                    {p.period}
                  </span>
                </div>

                <p
                  className={cn(
                    "mt-3 text-pretty text-sm leading-relaxed",
                    p.highlight ? "text-paper/75" : "text-ink-soft"
                  )}
                >
                  {p.tagline}
                </p>

                <ul className="mt-7 flex-1 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <span
                        className={cn(
                          "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full",
                          p.highlight
                            ? "bg-ember/30 text-ember"
                            : "bg-secondary text-primary"
                        )}
                      >
                        <Check className="size-3.5" />
                      </span>
                      <span className={p.highlight ? "text-paper/85" : "text-foreground"}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  onClick={() => go("#start")}
                  className={cn(
                    "mt-8 h-11 w-full cursor-pointer rounded-full text-base",
                    p.highlight
                      ? "bg-ember text-accent-foreground hover:bg-ember-deep"
                      : "bg-primary text-primary-foreground hover:bg-ember-deep"
                  )}
                >
                  {p.cta}
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
