import { useRef } from "react"
import { motion, useInView } from "motion/react"
import {
  LayoutGrid,
  Timer,
  GitBranch,
  Bell,
  ShieldCheck,
  LineChart,
} from "lucide-react"

const FEATURES = [
  {
    n: "01",
    icon: LayoutGrid,
    title: "Modular Boards",
    body: "Organize projects on a strict, grid-based board. Every task snaps to the system — no clutter, no guesswork.",
  },
  {
    n: "02",
    icon: Timer,
    title: "Deadline Engine",
    body: "Mathematical scheduling that maps dependencies and flags slippage before it costs you a sprint.",
  },
  {
    n: "03",
    icon: GitBranch,
    title: "Workflow Automation",
    body: "Define rules once. Taskora routes, assigns, and escalates work with rational precision.",
  },
  {
    n: "04",
    icon: Bell,
    title: "Signal, Not Noise",
    body: "Notifications reduced to essentials. You see exactly what needs you — and nothing else.",
  },
  {
    n: "05",
    icon: ShieldCheck,
    title: "Enterprise Security",
    body: "SOC 2 Type II, SSO, and granular roles. Bank-grade controls without the bureaucracy.",
  },
  {
    n: "06",
    icon: LineChart,
    title: "Clear Analytics",
    body: "High-contrast dashboards that turn raw data into decisions teams can act on instantly.",
  },
]

export function Features() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section id="features" className="bg-paper py-20 sm:py-28" ref={ref}>
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Section head — Swiss asymmetric grid */}
        <div className="grid grid-cols-1 gap-6 border-b border-ink pb-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <span className="label text-accent">02 — Capabilities</span>
          </div>
          <div className="md:col-span-8">
            <h2 className="text-3xl font-extrabold tracking-swiss sm:text-4xl md:text-5xl">
              Everything teams need. Nothing they don't.
            </h2>
            <p className="mt-4 max-w-xl text-mute">
              Taskora strips project management down to its essential function:
              clarity. Built on a rational grid, each feature does one job and
              does it well.
            </p>
          </div>
        </div>

        {/* Feature grid — hairline dividers, flat cards */}
        <div className="grid grid-cols-1 gap-px border border-hair bg-hair sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.n}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="group bg-paper p-7 transition-colors duration-200 hover:bg-ink hover:text-paper"
            >
              <div className="flex items-start justify-between">
                <f.icon className="size-6 transition-colors group-hover:text-accent" />
                <span className="label text-mute group-hover:text-white/40">{f.n}</span>
              </div>
              <h3 className="mt-6 text-xl font-bold tracking-swiss">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute group-hover:text-white/60">
                {f.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
