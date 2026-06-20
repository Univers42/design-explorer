import { useState } from "react"
import { motion } from "motion/react"
import { Check, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SectionHeader } from "@/components/SectionHeader"
import { tiers, type View } from "@/data"
import { cn } from "@/lib/utils"

export function Membership({
  navigate,
}: {
  navigate: (v: View, subject?: string) => void
}) {
  const [yearly, setYearly] = useState(true)

  return (
    <section className="px-5 pb-24 pt-28 md:px-10 md:pt-36">
      <SectionHeader
        eyebrow="Membership"
        title="Join the club"
        intro="Three ways to belong. Every tier opens the marina, the clubhouse and a community that lives for the water."
      />

      <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-border bg-white/5 p-1">
        <button
          type="button"
          onClick={() => setYearly(false)}
          aria-pressed={!yearly}
          className={cn(
            "cursor-pointer rounded-full px-5 py-1.5 text-xs tracking-[0.2em] transition-colors",
            !yearly ? "bg-foreground text-background" : "text-muted-foreground"
          )}
        >
          Monthly
        </button>
        <button
          type="button"
          onClick={() => setYearly(true)}
          aria-pressed={yearly}
          className={cn(
            "cursor-pointer rounded-full px-5 py-1.5 text-xs tracking-[0.2em] transition-colors",
            yearly ? "bg-foreground text-background" : "text-muted-foreground"
          )}
        >
          Yearly · 2 months free
        </button>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {tiers.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className={cn(
              "relative flex flex-col rounded-2xl border p-8 backdrop-blur-md",
              t.featured
                ? "border-gold/50 bg-card/60 shadow-[0_0_60px_-24px_var(--gold)]"
                : "border-border bg-card/35"
            )}
          >
            {t.featured && (
              <span className="absolute right-6 top-6 rounded-full border border-gold/40 px-3 py-1 font-geist text-[10px] uppercase tracking-[0.2em] text-gold">
                Most chosen
              </span>
            )}
            <h3 className="text-3xl">{t.name}</h3>
            <p className="mt-1 text-sm text-foreground/55">{t.tagline}</p>

            <div className="mt-6 flex items-baseline gap-2">
              <span className="text-5xl">
                €{yearly ? t.yearly.toLocaleString() : t.monthly.toLocaleString()}
              </span>
              <span className="font-geist text-xs lowercase text-muted-foreground">
                /{yearly ? "year" : "month"}
              </span>
            </div>

            <Button
              onClick={() => navigate("contact", `Membership enquiry — ${t.name}`)}
              variant={t.featured ? "default" : "outline"}
              className={cn(
                "mt-7 h-11 cursor-pointer rounded-full tracking-[0.15em]",
                !t.featured &&
                  "border-foreground/30 bg-transparent hover:bg-foreground/10 hover:text-foreground"
              )}
            >
              Apply for {t.name}
              <ArrowRight />
            </Button>

            <ul className="mt-8 space-y-3 border-t border-border pt-8">
              {t.perks.map((p) => (
                <li key={p} className="flex gap-3 text-sm text-foreground/70">
                  <Check className="mt-0.5 size-4 shrink-0 text-gold" />
                  <span className="tracking-wide">{p}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
