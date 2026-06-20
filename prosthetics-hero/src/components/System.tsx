import { motion } from "motion/react"
import { Cpu, Gauge as GaugeIcon, BatteryCharging, MonitorDot } from "lucide-react"
import { FEATURES } from "@/data"
import { Heatmap } from "./charts"

const ICONS = [Cpu, GaugeIcon, BatteryCharging, MonitorDot]

export function System() {
  return (
    <section id="system" className="border-b py-10">
      <div className="mx-auto max-w-[1320px] px-3 sm:px-4">
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <div className="font-mono text-[10.5px] uppercase tracking-wider text-primary">System / capabilities</div>
            <h2 className="mt-1 text-[1.5rem] font-semibold tracking-tight">How the limb thinks</h2>
          </div>
          <div className="hidden items-center gap-2 rounded-md border bg-card px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground sm:flex">
            <span className="status-dot animate-pulse-dot" style={{ background: "var(--green)" }} />
            all subsystems nominal
          </div>
        </div>

        <div className="grid grid-cols-12 gap-2">
          {FEATURES.map((f, i) => {
            const Icon = ICONS[i % ICONS.length]
            return (
              <motion.div
                key={f.code}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="panel col-span-12 flex flex-col sm:col-span-6 lg:col-span-3"
              >
                <div className="panel-head">
                  <span>{f.code}</span>
                  <Icon className="size-3.5 text-primary" />
                </div>
                <div className="flex flex-1 flex-col p-3">
                  <h3 className="text-[14px] font-semibold leading-snug">{f.title}</h3>
                  <p className="mt-1.5 flex-1 text-[12px] leading-relaxed text-muted-foreground">{f.body}</p>
                  <div className="mt-3 flex items-baseline gap-1.5 border-t pt-2.5">
                    <span className="num text-[20px] font-semibold tabular-nums text-primary">{f.stat}</span>
                    <span className="font-mono text-[9.5px] uppercase tracking-wider text-muted-foreground">{f.statLabel}</span>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* utilization heatmap strip */}
        <div className="panel mt-2">
          <div className="panel-head">
            <span>Fleet activity · last 18 weeks</span>
            <span className="flex items-center gap-1.5 font-mono text-[9px]">
              low
              <span className="status-dot" style={{ background: "var(--secondary)" }} />
              <span className="status-dot" style={{ background: "rgba(25,118,210,0.32)" }} />
              <span className="status-dot" style={{ background: "rgba(25,118,210,0.62)" }} />
              <span className="status-dot" style={{ background: "var(--blue)" }} />
              high
            </span>
          </div>
          <div className="p-3">
            <Heatmap />
          </div>
        </div>
      </div>
    </section>
  )
}
