import { motion } from "motion/react"
import { Check } from "lucide-react"
import { PLANS } from "@/data"
import { cn } from "@/lib/utils"

export function Plans() {
  return (
    <section id="plans" className="border-b py-10">
      <div className="mx-auto max-w-[1320px] px-3 sm:px-4">
        <div className="mb-4">
          <div className="font-mono text-[10.5px] uppercase tracking-wider text-primary">Plans / coverage</div>
          <h2 className="mt-1 text-[1.5rem] font-semibold tracking-tight">Pick a care tier</h2>
          <p className="mt-1 max-w-xl text-[12.5px] text-muted-foreground">
            Transparent tiers, no surprise line items. Eligibility and pricing confirmed before you commit.
          </p>
        </div>

        <div className="grid grid-cols-12 gap-2">
          {PLANS.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className={cn(
                "panel relative col-span-12 flex flex-col md:col-span-4",
                p.featured && "ring-2 ring-primary"
              )}
            >
              <div className="panel-head">
                <span>{p.name}</span>
                {p.featured && (
                  <span className="rounded bg-primary px-1.5 py-0.5 font-mono text-[9px] tracking-wider text-primary-foreground">
                    POPULAR
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col p-3.5">
                <div className="flex items-baseline gap-1.5">
                  <span className="num text-[28px] font-semibold leading-none tabular-nums">{p.price}</span>
                  <span className="text-[11px] text-muted-foreground">{p.cadence}</span>
                </div>
                <p className="mt-2 text-[12px] text-muted-foreground">{p.desc}</p>
                <ul className="mt-3 flex-1 space-y-1.5 border-t pt-3">
                  {p.feats.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-[12.5px]">
                      <Check className="mt-0.5 size-3.5 shrink-0 text-green" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#fitting"
                  className={cn(
                    "mt-4 inline-flex cursor-pointer items-center justify-center rounded-md px-4 py-2.5 text-[13px] font-semibold transition-[filter,background-color] focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none",
                    p.featured
                      ? "bg-primary text-primary-foreground hover:brightness-110"
                      : "border border-border bg-secondary text-foreground hover:bg-accent"
                  )}
                >
                  {p.price === "Custom" ? "Talk to sales" : "Get started"}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
