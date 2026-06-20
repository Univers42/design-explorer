import { motion } from "motion/react"
import { Check, Star } from "lucide-react"
import { tiers } from "@/data"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const EASE = [0.16, 1, 0.3, 1] as const

function scrollTo(href: string) {
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" })
}

export function Pricing() {
  return (
    <section id="tribe" className="relative bg-[#F3F4ED] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#0871E7]/12 px-4 py-1.5 font-sans text-[12px] font-semibold tracking-wide text-[#0871E7] uppercase">
            Join the Tribe
          </span>
          <h2 className="font-instrument mt-5 text-[40px] leading-[0.95] tracking-tight text-[#1a1a1a] md:text-[56px]">
            Quiet, for everyone
          </h2>
          <p className="mt-4 font-sans text-[16px] text-[#1a1a1a]/65 md:text-[18px]">
            Start free, forever. Upgrade only if you want a small circle of calm.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {tiers.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
              className={cn(
                "feat-card relative flex flex-col p-8",
                t.featured &&
                  "border-[#0871E7] bg-[#0871E7] text-white shadow-[8px_10px_0_0_rgba(8,113,231,0.25)] lg:-mt-4 lg:scale-[1.03]"
              )}
            >
              {t.featured && (
                <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-[#EA580C] px-3 py-1 font-sans text-[11px] font-bold tracking-wide text-white uppercase shadow-md">
                  <Star className="size-3 fill-white" /> Most loved
                </span>
              )}
              <h3
                className={cn(
                  "font-instrument text-[30px] tracking-tight",
                  t.featured ? "text-white" : "text-[#1a1a1a]"
                )}
              >
                {t.name}
              </h3>
              <div className="mt-3 flex items-end gap-1.5">
                <span
                  className={cn(
                    "font-instrument text-[48px] leading-none tracking-tight",
                    t.featured ? "text-white" : "text-[#0871E7]"
                  )}
                >
                  {t.price}
                </span>
                <span
                  className={cn(
                    "mb-1.5 font-sans text-[14px]",
                    t.featured ? "text-white/70" : "text-[#1a1a1a]/50"
                  )}
                >
                  {t.period}
                </span>
              </div>
              <p
                className={cn(
                  "mt-3 font-sans text-[14px] leading-relaxed",
                  t.featured ? "text-white/75" : "text-[#1a1a1a]/60"
                )}
              >
                {t.desc}
              </p>

              <ul className="mt-6 flex-1 space-y-3">
                {t.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <span
                      className={cn(
                        "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full",
                        t.featured ? "bg-white/20 text-white" : "bg-[#0871E7]/12 text-[#0871E7]"
                      )}
                    >
                      <Check className="size-3" />
                    </span>
                    <span
                      className={cn(
                        "font-sans text-[14px]",
                        t.featured ? "text-white/90" : "text-[#1a1a1a]/75"
                      )}
                    >
                      {feat}
                    </span>
                  </li>
                ))}
              </ul>

              <Button
                onClick={() => scrollTo("#access")}
                variant={t.featured ? "accent" : "outline"}
                className="mt-8 w-full"
              >
                {t.cta}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
