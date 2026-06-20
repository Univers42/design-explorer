import { useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import { Check } from "lucide-react"
import { PLANS } from "@/data"
import { Squish } from "./Squish"

export function Pricing() {
  const reduce = useReducedMotion()
  const [yearly, setYearly] = useState(false)
  return (
    <section id="pricing" className="relative px-4 sm:px-6 py-24">
      <div className="mx-auto max-w-[1400px]">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex clay rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider text-ink-soft">
            Pricing
          </span>
          <h2 className="mt-5 text-balance text-4xl sm:text-5xl font-black tracking-tight text-ink">
            Pick a texture
          </h2>

          {/* squishy billing toggle */}
          <div className="mt-7 inline-flex items-center gap-3 clay-inset rounded-full p-1.5">
            {(["Monthly", "Yearly"] as const).map((opt) => {
              const on = (opt === "Yearly") === yearly
              return (
                <Squish
                  key={opt}
                  onClick={() => setYearly(opt === "Yearly")}
                  className={`rounded-full px-5 py-2 text-sm font-bold ${
                    on ? "jelly-ink gloss text-white" : "text-mist"
                  }`}
                >
                  {opt}
                  {opt === "Yearly" && <span className="ml-1.5 text-jelly-deep">-20%</span>}
                </Squish>
              )
            })}
          </div>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <motion.div
              key={p.name}
              initial={reduce ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ type: "spring", stiffness: 140, damping: 16, delay: i * 0.06 }}
              whileHover={reduce ? undefined : { y: -8 }}
              className={`relative rounded-[2.25rem] p-8 ${
                p.featured
                  ? "jelly-ink gloss text-white"
                  : "clay text-ink"
              }`}
            >
              {p.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full jelly gloss px-4 py-1 text-xs font-black text-ink">
                  Most loved
                </span>
              )}
              <h3 className={`text-lg font-extrabold ${p.featured ? "text-jelly" : "text-ink"}`}>
                {p.name}
              </h3>
              <p className={`mt-1 text-sm ${p.featured ? "text-white/70" : "text-mist"}`}>
                {p.blurb}
              </p>
              <div className="mt-5 flex items-end gap-1">
                <span className="text-5xl font-black">
                  {yearly && p.price.startsWith("$")
                    ? `$${Math.round(Number(p.price.slice(1)) * 0.8)}`
                    : p.price}
                </span>
                <span className={`mb-1.5 text-sm ${p.featured ? "text-white/60" : "text-mist"}`}>
                  {p.unit}
                </span>
              </div>
              <ul className="mt-6 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-[15px]">
                    <span
                      className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${
                        p.featured ? "bg-jelly text-ink" : "bg-ink text-jelly"
                      }`}
                    >
                      <Check className="h-3 w-3" />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <Squish
                as="a"
                href="#demo"
                className={`mt-8 block rounded-full px-6 py-3.5 text-center text-base font-extrabold ${
                  p.featured ? "jelly gloss text-ink" : "clay squish-deep text-ink"
                }`}
              >
                {p.price === "Custom" ? "Talk to us" : "Start free trial"}
              </Squish>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
