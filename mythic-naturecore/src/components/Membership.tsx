import { Check } from "lucide-react"
import { Reveal } from "@/components/Reveal"
import { Button } from "@/components/ui/button"
import { TIERS } from "@/data"
import { cn } from "@/lib/utils"

export function Membership() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="membership" className="relative py-28">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs uppercase tracking-[0.28em] text-biolum">
            Grow with us
          </span>
          <h2 className="mt-4 font-display text-[clamp(2rem,4.4vw,3.4rem)] leading-tight text-spore">
            Membership that reseeds itself.
          </h2>
          <p className="mt-4 text-mist">
            Living rituals renewed each season — reformulated as your skin and
            the wild biomes change. Pause or take root anytime.
          </p>
        </Reveal>

        <div className="mt-16 grid items-stretch gap-6 lg:grid-cols-3">
          {TIERS.map((t, i) => (
            <Reveal
              key={t.name}
              delay={i * 110}
              className={cn(
                "relative flex flex-col rounded-[2.2rem] p-8 transition-all duration-500 hover:-translate-y-2",
                t.featured
                  ? "glow-biolum scale-[1.02] bg-gradient-to-b from-bark/90 to-void-2/90"
                  : "glass-cell"
              )}
            >
              {t.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-chloro to-biolum px-4 py-1 text-[0.65rem] font-semibold uppercase tracking-widest text-void">
                  Most rooted
                </span>
              )}
              <h3 className="font-display text-2xl text-spore">{t.name}</h3>
              <div className="mt-4 flex items-end gap-1">
                <span className="font-display text-5xl text-biolum-grad">
                  {t.price}
                </span>
                <span className="mb-1.5 text-sm text-mist/70">{t.cadence}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-mist">
                {t.blurb}
              </p>

              <ul className="mt-7 flex grow flex-col gap-3">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm text-spore/90">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-chloro/15 text-chloro">
                      <Check className="size-3.5" strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>

              <Button
                variant={t.variant}
                className="mt-8 w-full"
                onClick={() => go("#join")}
              >
                {t.cta}
              </Button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
