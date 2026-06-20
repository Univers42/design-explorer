import { motion } from "motion/react"
import { Check } from "lucide-react"
import { tuition } from "@/data"
import { cn } from "@/lib/utils"

export function Tuition() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="tuition" className="px-5 py-28 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mx-auto max-w-2xl text-center">
          <p className="overline">Tuition</p>
          <h2 className="mt-4 font-heading text-[clamp(2rem,5vw,3.4rem)] font-medium leading-[1.05] text-[var(--fg)]">
            Choose your <span className="brass-text italic">standing</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl font-body text-lg text-[var(--muted-fg)]">
            From the public reading hall to an endowed chair — every plan grants the
            same diligent agent, kept to the same scholarly standard.
          </p>
        </header>

        <div className="brass-rule my-14 mx-auto w-full max-w-lg">
          <span className="font-label text-sm tracking-[0.4em]">⚜</span>
        </div>

        <div className="grid items-stretch gap-6 lg:grid-cols-3">
          {tuition.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                "oak-card relative flex flex-col rounded-sm p-8",
                p.featured && "border-[var(--accent-brass)] lg:-mt-4 lg:mb-4"
              )}
            >
              {p.featured && (
                <span className="wax-seal absolute -top-4 left-1/2 -translate-x-1/2 rounded-full px-4 py-1.5 text-[0.58rem] uppercase tracking-[0.18em]">
                  Most Esteemed
                </span>
              )}
              <p className="font-label text-sm uppercase tracking-[0.2em] text-[var(--accent-brass)]">
                {p.name}
              </p>
              <p className="mt-4 font-body text-[0.98rem] italic text-[var(--muted-fg)]">
                {p.blurb}
              </p>
              <div className="mt-6 flex items-end gap-1">
                <span className="font-heading text-5xl text-[var(--fg)]">
                  {p.price === "Bespoke" ? "" : "$"}
                  {p.price}
                </span>
                <span className="mb-2 font-body text-sm text-[var(--muted-fg)]">
                  {p.cadence}
                </span>
              </div>

              <div className="brass-rule my-6 w-full">
                <span className="font-label text-xs tracking-[0.3em]">·</span>
              </div>

              <ul className="flex-1 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 font-body text-[var(--fg)]/90">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-brass)]" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => go("#correspond")}
                className={cn(
                  "mt-8 cursor-pointer rounded-md px-6 py-3.5 text-sm uppercase",
                  p.featured ? "btn-brass" : "btn-ink"
                )}
              >
                {p.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
