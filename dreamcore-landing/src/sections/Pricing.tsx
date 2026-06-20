import { useState } from "react"
import { motion } from "motion/react"
import { Check } from "lucide-react"
import { tiers } from "@/data"
import { cn } from "@/lib/utils"

export default function Pricing() {
  const [yearly, setYearly] = useState(false)

  const price = (p: string) => {
    if (!yearly || p === "$0") return p
    const n = Number(p.replace("$", ""))
    return `$${Math.round(n * 10)}`
  }

  return (
    <section id="passes" className="relative px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <span className="text-xs tracking-[0.25em] text-muted-foreground uppercase">
            Passes through the glass
          </span>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl">
            Choose how deep <span className="text-iri">you wander</span>
          </h2>

          {/* billing toggle */}
          <div className="mt-7 inline-flex items-center gap-3 rounded-full glass iri-edge p-1.5">
            <button
              onClick={() => setYearly(false)}
              className={cn(
                "cursor-pointer rounded-full px-5 py-2 text-sm transition-all duration-300 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                !yearly ? "glass-strong text-foreground" : "text-foreground/60"
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={cn(
                "cursor-pointer rounded-full px-5 py-2 text-sm transition-all duration-300 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                yearly ? "glass-strong text-foreground" : "text-foreground/60"
              )}
            >
              Yearly
              <span className="ml-2 rounded-full bg-mint/20 px-2 py-0.5 text-[10px] text-mint">
                2 free
              </span>
            </button>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {tiers.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "iri-edge glass-sheen relative overflow-hidden rounded-[2rem] p-7",
                t.featured ? "glass-strong glow-soft md:-translate-y-3" : "glass"
              )}
            >
              <div
                className="anim-morph absolute -right-10 -top-10 h-36 w-36 rounded-full opacity-40 blur-3xl"
                style={{ background: t.tint }}
              />
              {t.featured && (
                <span className="mb-4 inline-flex rounded-full bg-white/15 px-3 py-1 text-[10px] tracking-[0.2em] text-foreground uppercase">
                  Most chosen
                </span>
              )}
              <h3 className="font-serif text-3xl text-foreground">{t.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{t.blurb}</p>

              <div className="mt-5 flex items-end gap-1">
                <span className="font-serif text-5xl text-iri">{price(t.price)}</span>
                <span className="mb-1.5 text-sm text-muted-foreground">
                  {t.price === "$0" ? t.cadence : yearly ? "/ year" : t.cadence}
                </span>
              </div>

              <ul className="mt-6 space-y-3">
                {t.perks.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-sm text-foreground/85">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: t.tint }}
                    />
                    {p}
                  </li>
                ))}
              </ul>

              <button
                onClick={() =>
                  document.querySelector("#gateway")?.scrollIntoView({ behavior: "smooth" })
                }
                className={cn(
                  "mt-7 w-full cursor-pointer rounded-2xl px-6 py-3 text-sm font-medium transition-transform duration-300 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                  t.featured
                    ? "glass-strong glass-sheen iri-edge text-foreground"
                    : "glass text-foreground/90 hover:bg-white/10"
                )}
              >
                {t.price === "$0" ? "Start wandering" : `Choose ${t.name}`}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
