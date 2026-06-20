import { motion } from "motion/react"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"
import { vaults } from "@/data"

export function Vaults() {
  return (
    <section id="vaults" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6 md:py-32">
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-bitcoin">
          / Vaults
        </p>
        <h2 className="font-heading mt-4 text-[clamp(2rem,5vw,3.4rem)] font-bold leading-[1.02] tracking-tight text-white">
          Stake a vault, <span className="text-gradient-btc">compound</span> reach.
        </h2>
        <p className="mt-4 text-fg-muted">
          BTC-denominated engagements. Cancel any cycle. Yield reported on-chain.
        </p>
      </div>

      <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
        {vaults.map((v, i) => (
          <motion.div
            key={v.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className={cn(
              "relative flex flex-col rounded-card border p-7 transition-all duration-300",
              v.featured
                ? "border-bitcoin/50 bg-surface shadow-[0_30px_90px_-34px_rgba(247,147,26,0.7)]"
                : "border-white/8 bg-surface/50 hover:border-bitcoin/30"
            )}
          >
            {v.featured && (
              <span className="btc-cta absolute -top-3 left-7 rounded-pill px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em]">
                Most staked
              </span>
            )}
            <h3 className="font-heading text-xl font-semibold text-white">{v.name}</h3>
            <p className="mt-1 text-sm text-fg-muted">{v.blurb}</p>

            <div className="mt-6 flex items-end gap-1.5">
              <span className="text-bitcoin">â¿</span>
              <span
                className={cn(
                  "font-mono text-4xl font-bold leading-none",
                  v.featured ? "text-gradient-btc" : "text-white"
                )}
              >
                {v.price}
              </span>
              {v.unit && (
                <span className="mb-1 font-mono text-xs text-fg-muted">{v.unit}</span>
              )}
            </div>
            <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-gold">
              {v.apy}
            </p>

            <ul className="mt-6 flex-1 space-y-3">
              {v.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-fg-muted">
                  <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-bitcoin/15 text-bitcoin">
                    <Check size={11} strokeWidth={3} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
              }}
              className={cn(
                "mt-7 inline-flex cursor-pointer items-center justify-center rounded-pill px-5 py-3 font-mono text-sm font-bold uppercase tracking-[0.1em] transition-all",
                v.featured
                  ? "btc-cta hover:-translate-y-0.5"
                  : "border border-bitcoin/30 text-white hover:bg-bitcoin/10"
              )}
            >
              {v.price === "Custom" ? "Talk to us" : "Stake vault"}
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
