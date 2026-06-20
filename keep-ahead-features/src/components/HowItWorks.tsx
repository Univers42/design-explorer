import { motion } from "motion/react"
import { Check } from "lucide-react"
import { pillars } from "@/data"
import { FadeUp } from "./FadeUp"
import { AuroraMesh } from "./AuroraMesh"

export function HowItWorks() {
  return (
    <section id="how" className="relative overflow-hidden py-24 sm:py-32">
      <AuroraMesh className="opacity-60" />
      <div className="pointer-events-none absolute inset-0 z-[1] bg-ink/55" />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-2">
        <FadeUp>
          <p className="mb-3 text-sm font-600 uppercase tracking-[0.2em] text-aurora-violet">
            How it works
          </p>
          <h2 className="text-3xl font-700 leading-tight sm:text-5xl">
            One ranked brief.
            <br />
            <span className="aurora-text">Zero noise.</span>
          </h2>
          <p className="mt-4 max-w-md text-fg-muted">
            We watch the entire field, score every signal against your profile,
            and assemble a brief built only for you — paired with a clear next move.
          </p>

          <div className="mt-9 space-y-5">
            {pillars.map((p, i) => (
              <motion.div
                key={p.label}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex gap-4"
              >
                <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-xl aurora-glass text-aurora-cyan">
                  <p.icon className="size-5" />
                </span>
                <div>
                  <h3 className="font-display font-600 text-fg">{p.label}</h3>
                  <p className="mt-1 text-sm text-fg-muted">{p.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </FadeUp>

        {/* Faux product panel — a "today's brief" preview */}
        <FadeUp delay={0.15}>
          <div className="aurora-ring shimmer relative rounded-card aurora-glass p-1.5">
            <div className="rounded-[1.25rem] bg-ink/70 p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="size-2.5 rounded-full bg-aurora-magenta-2/80" />
                  <span className="size-2.5 rounded-full bg-aurora-gold/80" />
                  <span className="size-2.5 rounded-full bg-aurora-lime/80" />
                </div>
                <span className="text-xs text-fg-dim-2">Today · 06:00</span>
              </div>

              <div className="mt-5">
                <div className="text-xs font-600 uppercase tracking-wider text-aurora-cyan">
                  Your Signal Brief
                </div>
                <div className="mt-1 font-display text-lg font-600">
                  3 things that change your week
                </div>
              </div>

              <div className="mt-5 space-y-3">
                {[
                  { tag: "Launch", txt: "New open-weights model beats last-gen on your eval set." },
                  { tag: "Pricing", txt: "Inference cost for your stack dropped 38% overnight." },
                  { tag: "For you", txt: "A pattern in agent tooling matches your roadmap." },
                ].map((row, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 + i * 0.12 }}
                    className="flex items-start gap-3 rounded-xl border border-white/8 bg-white/[0.03] p-3"
                  >
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-md aurora-fill text-ink">
                      <Check className="size-3.5" />
                    </span>
                    <div>
                      <span className="mr-2 rounded bg-white/8 px-1.5 py-0.5 text-[10px] font-600 uppercase tracking-wide text-aurora-violet">
                        {row.tag}
                      </span>
                      <span className="text-sm text-fg-muted">{row.txt}</span>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between rounded-xl bg-white/[0.03] p-3 text-xs">
                <span className="text-fg-dim-2">Read time</span>
                <span className="aurora-text font-display font-700">4 min 52 s</span>
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
