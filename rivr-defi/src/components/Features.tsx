import { motion } from "motion/react"
import { ArrowUpRight } from "lucide-react"
import { FEATURES, type Feature } from "@/data"
import { cn } from "@/lib/utils"

const ease = [0.22, 1, 0.36, 1] as const

const ACCENT: Record<Feature["accent"], { text: string; glow: string; border: string }> = {
  cyan: { text: "text-neon-cyan", glow: "group-hover:shadow-[0_0_30px_rgba(0,240,255,0.18)]", border: "group-hover:border-neon-cyan/60" },
  magenta: { text: "text-neon-magenta", glow: "group-hover:shadow-[0_0_30px_rgba(255,43,214,0.18)]", border: "group-hover:border-neon-magenta/60" },
  lime: { text: "text-neon-lime", glow: "group-hover:shadow-[0_0_30px_rgba(173,255,47,0.16)]", border: "group-hover:border-neon-lime/60" },
  violet: { text: "text-neon-violet", glow: "group-hover:shadow-[0_0_30px_rgba(124,92,255,0.2)]", border: "group-hover:border-neon-violet/60" },
}

export function Features() {
  const go = () => document.querySelector("#pricing")?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="features" className="mx-auto w-full max-w-[1536px] px-3 py-10 md:px-5 md:py-20">
      <div className="mb-10 flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-neon-magenta neon-text-magenta">
            // SYSTEM.MODULES
          </p>
          <h2 className="mt-3 font-display text-3xl font-extrabold uppercase leading-[1.05] text-ink md:text-5xl">
            Architected for{" "}
            <span className="text-neon-cyan neon-text">high-performance DeFi</span>
          </h2>
        </div>
        <button
          onClick={go}
          className="group inline-flex shrink-0 cursor-pointer items-center gap-2 border border-border-neon bg-void/40 px-6 py-3 font-mono text-xs font-bold uppercase tracking-[0.18em] text-ink transition-colors hover:border-neon-cyan hover:text-neon-cyan chamfer-sm"
        >
          Start Staking
          <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:grid-rows-2">
        {FEATURES.map((f, i) => {
          const a = ACCENT[f.accent]
          const Icon = f.icon
          const tall = i === 0
          return (
            <motion.article
              key={f.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.08, ease }}
              className={cn(
                "group relative flex flex-col justify-between overflow-hidden border border-border-neon bg-panel/50 p-6 transition-all duration-300 chamfer md:p-8",
                a.glow,
                a.border,
                tall && "md:row-span-2 md:min-h-[28rem]"
              )}
            >
              {/* watermark icon */}
              <Icon
                className={cn(
                  "pointer-events-none absolute -bottom-8 -right-8 size-48 opacity-[0.06] transition-transform duration-500 group-hover:scale-110",
                  a.text
                )}
                strokeWidth={1}
              />
              <div className="relative">
                <div className="mb-5 flex items-center justify-between">
                  <span className={cn("grid size-11 place-items-center border border-border-neon bg-void chamfer-sm", a.text)}>
                    <Icon className="size-5" />
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
                    {f.tag}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold leading-snug text-ink md:text-xl">
                  {f.title}
                </h3>
              </div>
              <p className="relative mt-5 font-mono text-xs leading-relaxed text-ink-dim md:text-sm">
                {f.body}
              </p>
            </motion.article>
          )
        })}
      </div>
    </section>
  )
}
