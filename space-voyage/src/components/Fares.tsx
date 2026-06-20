import { Check } from "lucide-react"
import { Reveal } from "@/components/Reveal"
import { SectionHead } from "@/components/SectionHead"
import { Button } from "@/components/ui/button"
import { FARES } from "@/data"
import { cn } from "@/lib/utils"

function go(href: string) {
  const el = document.querySelector(href)
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
}

export function Fares() {
  return (
    <section id="fares" className="relative scroll-mt-24 px-4 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHead
          eyebrow="Fares"
          title="Book the slow way out"
          blurb="No surge pricing, no fine print. One honest fare for each kind of traveller, with the passage included from launch to splashdown."
        />

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {FARES.map((f, i) => (
            <Reveal key={f.name} delay={i * 0.08}>
              <article
                className={cn(
                  "flex h-full flex-col rounded-3xl border p-7 transition-all duration-300",
                  f.featured
                    ? "border-terracotta/40 bg-bark text-cream shadow-lift lg:-translate-y-3 lg:scale-[1.02]"
                    : "border-border bg-card text-bark shadow-soft hover:-translate-y-1 hover:shadow-lift"
                )}
              >
                {f.featured && (
                  <span className="mb-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-terracotta px-3 py-1 text-xs font-semibold text-cream">
                    Most chosen
                  </span>
                )}
                <h3
                  className={cn(
                    "font-serif text-2xl",
                    f.featured ? "text-cream" : "text-bark"
                  )}
                >
                  {f.name}
                </h3>
                <div className="mt-3 flex items-baseline gap-1.5">
                  <span className="font-serif text-4xl">{f.price}</span>
                  <span
                    className={cn(
                      "text-sm",
                      f.featured ? "text-cream/70" : "text-bark-soft"
                    )}
                  >
                    {f.cadence}
                  </span>
                </div>
                <p
                  className={cn(
                    "mt-3 text-sm leading-relaxed",
                    f.featured ? "text-cream/80" : "text-bark-soft"
                  )}
                >
                  {f.blurb}
                </p>

                <ul className="mt-6 flex flex-1 flex-col gap-3">
                  {f.perks.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-sm">
                      <span
                        className={cn(
                          "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full",
                          f.featured ? "bg-terracotta/30 text-cream" : "bg-secondary text-olive-deep"
                        )}
                      >
                        <Check className="size-3" />
                      </span>
                      <span className={f.featured ? "text-cream/90" : "text-bark-soft"}>
                        {p}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  onClick={() => go("#launch")}
                  variant={f.featured ? "default" : "outline"}
                  className={cn("mt-7 w-full", f.featured && "shadow-none")}
                >
                  {f.cta}
                </Button>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
