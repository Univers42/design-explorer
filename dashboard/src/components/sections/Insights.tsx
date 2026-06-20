import { Zap, Rocket, FlaskConical, TrendingUp, type LucideIcon } from "lucide-react"
import { motion } from "motion/react"
import { barsActive, barsMuted, experiments, activity } from "@/data"

const iconMap: Record<string, LucideIcon> = { Zap, Rocket, FlaskConical }

export default function Insights() {
  return (
    <section id="insights" className="snap-start scroll-mt-24 py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-8">
          <span className="label text-sm text-pink">Block analytics</span>
          <h2 className="display mt-2 text-[clamp(2rem,5vw,3.5rem)] uppercase">
            Weekly insights
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* big chart block */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="block block-lg bg-paper p-6 lg:col-span-8"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="flex size-9 items-center justify-center rounded-lg border-[3px] border-ink bg-neon">
                  <TrendingUp className="size-5 text-ink" strokeWidth={3} />
                </span>
                <h3 className="font-display text-xl font-bold tracking-tight">
                  Engagement / minute
                </h3>
              </div>
              <span className="rounded-full border-[3px] border-ink bg-pink px-3 py-1 font-display text-xs font-bold uppercase tracking-wide text-white">
                +18% wow
              </span>
            </div>

            {/* bars */}
            <div className="mt-8 flex h-44 items-end gap-[3px]">
              {barsActive.map((h, i) => (
                <motion.span
                  key={`a-${i}`}
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.008, duration: 0.35 }}
                  style={{ height: `${h}%`, transformOrigin: "bottom" }}
                  className="min-w-[4px] flex-1 rounded-t-sm border-2 border-ink bg-neon"
                />
              ))}
              {barsMuted.map((h, i) => (
                <motion.span
                  key={`m-${i}`}
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: (barsActive.length + i) * 0.006, duration: 0.3 }}
                  style={{ height: `${h}%`, transformOrigin: "bottom" }}
                  className="min-w-[4px] flex-1 rounded-t-sm border-2 border-ink/30 bg-ink/10"
                />
              ))}
            </div>

            <div className="mt-4 flex items-center gap-6 border-t-[3px] border-ink pt-4 text-xs font-bold uppercase tracking-wide">
              <span className="flex items-center gap-2">
                <span className="size-3 rounded-sm border-2 border-ink bg-neon" /> This week
              </span>
              <span className="flex items-center gap-2 text-ink/60">
                <span className="size-3 rounded-sm border-2 border-ink/30 bg-ink/10" /> History
              </span>
            </div>
          </motion.div>

          {/* experiments */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="block block-lg bg-ink p-6 text-paper lg:col-span-4"
          >
            <h3 className="font-display text-xl font-bold tracking-tight text-neon">
              Growth experiments
            </h3>
            <p className="mt-1 text-sm text-paper/60">Sprint Retrospective</p>

            <ul className="mt-6 space-y-4">
              {experiments.map((exp) => {
                const Icon = iconMap[exp.icon] ?? Zap
                return (
                  <li
                    key={exp.name}
                    className="flex items-center gap-3 rounded-xl border-[3px] border-paper/20 p-3"
                  >
                    <span
                      className={`flex size-10 shrink-0 items-center justify-center rounded-lg border-[3px] border-ink ${exp.color}`}
                    >
                      <Icon className="size-5 text-ink" strokeWidth={3} />
                    </span>
                    <span className="flex-1 font-display text-sm font-bold">
                      {exp.name}
                    </span>
                    <span className="flex size-9 items-center justify-center rounded-full border-2 border-paper bg-paper font-display text-sm font-bold text-ink">
                      {exp.team}
                    </span>
                  </li>
                )
              })}
            </ul>
          </motion.div>

          {/* activity feed full width */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="block block-lg bg-paper p-6 lg:col-span-12"
          >
            <h3 className="mb-5 font-display text-xl font-bold tracking-tight">
              Team activity
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {activity.map((a) => (
                <div
                  key={a.who}
                  className="block block-hover block-sm bg-paper p-4"
                >
                  <div
                    className={`flex size-11 items-center justify-center rounded-full border-[3px] border-ink font-display text-base font-bold ${a.color} ${
                      a.color === "bg-sun" || a.color === "bg-neon" || a.color === "bg-cyan"
                        ? "text-ink"
                        : "text-white"
                    }`}
                  >
                    {a.who
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <p className="mt-3 font-display text-sm font-bold leading-tight">
                    {a.who}
                  </p>
                  <p className="mt-1 text-xs font-medium text-ink/60">{a.what}</p>
                  <p className="mt-2 inline-block rounded-full border-2 border-ink bg-cyan px-2 py-0.5 text-[10px] font-bold uppercase">
                    {a.time}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
