import { ArrowUpRight, ArrowDownRight, ArrowRight, TrendingUp, Cpu, Radio } from "lucide-react"
import { motion } from "motion/react"
import { KPIS, BULLETS, GAIT_A, GAIT_B, TICKER } from "@/data"
import { Sparkline, Bullet, Gauge, GaitChart } from "./charts"
import { VideoPanel } from "./VideoPanel"
import { cn } from "@/lib/utils"

const ACCENT_BG: Record<string, string> = {
  blue: "var(--blue)",
  green: "var(--green)",
  amber: "var(--amber)",
  violet: "var(--violet)",
}

function PanelHead({ title, right }: { title: string; right?: React.ReactNode }) {
  return (
    <div className="panel-head">
      <span>{title}</span>
      {right}
    </div>
  )
}

function LiveTag() {
  return (
    <span className="inline-flex items-center gap-1 font-mono text-[9.5px] tracking-wider text-muted-foreground">
      <span className="status-dot animate-pulse-dot" style={{ background: "var(--green)" }} />
      LIVE
    </span>
  )
}

export function Hero() {
  return (
    <section id="top" className="relative border-b">
      <div className="absolute inset-0 grid-bg opacity-60" aria-hidden />
      <div className="relative mx-auto max-w-[1320px] px-3 pt-5 pb-3 sm:px-4 sm:pt-7">
        {/* Title strip */}
        <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
          <div className="max-w-2xl">
            <a
              href="#system"
              className="group mb-2 inline-flex items-center gap-1.5 rounded-md border border-primary/30 bg-accent px-2 py-1 font-mono text-[10.5px] font-medium tracking-wide text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              SEEN ON SHARK TANK IN INDIA
              <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
            </a>
            <h1 className="text-[1.6rem] leading-[1.12] font-semibold tracking-tight text-foreground sm:text-[2.1rem]">
              Simple, smart prosthetics made for people who keep fighting.
            </h1>
            <p className="mt-2 max-w-md text-[13px] text-muted-foreground">
              Reclaim your movement now — and watch every step, grip and charge stream into one live console.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="#fitting"
              className="group inline-flex cursor-pointer items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-[13px] font-semibold text-primary-foreground transition-[filter] hover:brightness-110 focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none"
            >
              Try a free fitting
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#console"
              className="hidden cursor-pointer items-center gap-2 rounded-md border bg-card px-4 py-2.5 text-[13px] font-medium text-foreground transition-colors hover:bg-secondary sm:inline-flex"
            >
              View console
            </a>
          </div>
        </div>

        {/* KPI row — 4 cards, minimal padding, sparklines */}
        <div className="mb-2 grid grid-cols-2 gap-2 lg:grid-cols-4">
          {KPIS.map((k, i) => (
            <motion.div
              key={k.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="panel p-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {k.label}
                </span>
                <span
                  className="status-dot"
                  style={{ background: ACCENT_BG[k.accent] }}
                />
              </div>
              <div className="mt-1 flex items-end justify-between gap-2">
                <div>
                  <div className="num text-[20px] leading-none font-semibold tabular-nums">{k.value}</div>
                  <div className="mt-1 flex items-center gap-1">
                    <span
                      className={cn(
                        "inline-flex items-center gap-0.5 num text-[11px] font-medium tabular-nums",
                        k.up ? "text-green" : "text-amber"
                      )}
                    >
                      {k.up ? <ArrowUpRight className="size-3" /> : <ArrowDownRight className="size-3" />}
                      {k.delta}
                    </span>
                    <span className="text-[10px] text-muted-foreground">{k.sub}</span>
                  </div>
                </div>
              </div>
              <div className="mt-2 h-[34px]">
                <Sparkline data={k.spark} accent={k.accent} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Main console grid */}
        <div className="grid grid-cols-12 gap-2">
          {/* Live limb feed (video) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="panel col-span-12 overflow-hidden lg:col-span-5"
          >
            <PanelHead
              title="Live limb feed · sensor cam"
              right={<LiveTag />}
            />
            <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:h-[284px]">
              <VideoPanel className="absolute inset-0" />
              {/* HUD overlays */}
              <div className="pointer-events-none absolute left-2 top-2 flex flex-col gap-1">
                {[
                  ["actuator", "online", "var(--green)"],
                  ["torque", "38.2 N·m", "var(--blue)"],
                  ["temp", "31.4°C", "var(--amber)"],
                ].map(([k, v, c]) => (
                  <span
                    key={k}
                    className="flex items-center gap-1.5 rounded bg-black/45 px-1.5 py-0.5 font-mono text-[9.5px] text-white backdrop-blur-sm"
                  >
                    <span className="status-dot" style={{ background: c }} />
                    {k}: <span className="tabular-nums">{v}</span>
                  </span>
                ))}
              </div>
              <div className="pointer-events-none absolute bottom-2 right-2 rounded bg-black/45 px-1.5 py-0.5 font-mono text-[9.5px] text-white backdrop-blur-sm">
                REC ● 60fps
              </div>
            </div>
          </motion.div>

          {/* Gait waveform */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="panel col-span-12 sm:col-span-7 lg:col-span-4"
          >
            <PanelHead
              title="Gait waveform · L/R"
              right={
                <span className="flex items-center gap-2 font-mono text-[9px]">
                  <span className="flex items-center gap-1"><span className="status-dot" style={{ background: "var(--blue)" }} />L</span>
                  <span className="flex items-center gap-1"><span className="status-dot" style={{ background: "var(--green)" }} />R</span>
                </span>
              }
            />
            <div className="p-2.5">
              <GaitChart a={GAIT_A} b={GAIT_B} className="h-[120px]" />
              <div className="mt-2 grid grid-cols-3 gap-2 border-t pt-2">
                {[
                  ["cadence", "112", "spm"],
                  ["symmetry", "92", "%"],
                  ["latency", "18", "ms"],
                ].map(([k, v, u]) => (
                  <div key={k}>
                    <div className="font-mono text-[9px] uppercase tracking-wider text-muted-foreground">{k}</div>
                    <div className="num text-[14px] font-semibold tabular-nums">
                      {v}<span className="text-[10px] text-muted-foreground"> {u}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Gauge + bullets */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22 }}
            className="panel col-span-12 sm:col-span-5 lg:col-span-3"
          >
            <PanelHead title="Mobility index" right={<TrendingUp className="size-3 text-green" />} />
            <div className="p-2.5">
              <Gauge value={94} label="vs 90 target" />
              <div className="mt-2 space-y-2 border-t pt-2.5">
                {BULLETS.map((b) => (
                  <Bullet key={b.label} {...b} />
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Ticker tape */}
        <div className="mt-2 overflow-hidden rounded-md border bg-card">
          <div className="flex items-center gap-3 border-b px-2.5 py-1">
            <span className="flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-wider text-muted-foreground">
              <Radio className="size-3 text-primary" /> stream
            </span>
            <span className="flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-wider text-muted-foreground">
              <Cpu className="size-3" /> edge-node-04
            </span>
          </div>
          <div className="relative overflow-hidden py-1.5">
            <div className="flex w-max animate-ticker gap-6 whitespace-nowrap will-change-transform">
              {[...TICKER, ...TICKER].map((t, i) => (
                <span key={i} className="num flex items-center gap-1.5 text-[11px] tabular-nums text-muted-foreground">
                  <span className="status-dot" style={{ background: i % 3 === 0 ? "var(--green)" : i % 3 === 1 ? "var(--blue)" : "var(--amber)" }} />
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
