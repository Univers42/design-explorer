import { motion } from "motion/react"
import {
  Radar,
  Cpu,
  ShieldCheck,
  Gauge,
  Orbit,
  Layers,
} from "lucide-react"

const FEATURES = [
  {
    icon: Radar,
    title: "360° track perception",
    body: "Solid-state LiDAR plus thermal vision builds a live point cloud of every meter of track, day or night.",
  },
  {
    icon: Cpu,
    title: "On-unit edge AI",
    body: "84 TOPS of inference runs on the unit itself — decisions in milliseconds, with zero cloud dependency.",
  },
  {
    icon: ShieldCheck,
    title: "Triple-redundant safety",
    body: "Independent fail-safe channels and a hardware kill-switch certified to SIL-4 rail standards.",
  },
  {
    icon: Gauge,
    title: "Predictive headway",
    body: "Models braking distance against weight, grade, and weather to hold optimal spacing automatically.",
  },
  {
    icon: Orbit,
    title: "Configurator-ready",
    body: "Spin, zoom, and swap finishes for every variant before a single unit leaves the factory floor.",
  },
  {
    icon: Layers,
    title: "Fleet digital twin",
    body: "Every physical unit mirrors into a live 3D twin — monitor, simulate, and update over the air.",
  },
]

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-10">
      <div className="mb-14 max-w-2xl">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-hotspot">
          / Capabilities
        </span>
        <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          Engineered to be inspected from every angle
        </h2>
        <p className="mt-4 font-display text-lg text-ink-soft">
          The same scrutiny you give the model in the preview, the hardware gives
          the track. Here is what is spinning inside the RX-1.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            className="preview-card group p-6 transition-transform hover:-translate-y-1"
          >
            <div className="grid size-12 place-items-center rounded-2xl bg-canvas text-hotspot shadow-[inset_3px_3px_7px_#d2d5da,inset_-3px_-3px_7px_#ffffff] transition-colors group-hover:text-hotspot-deep">
              <f.icon className="size-6" />
            </div>
            <h3 className="mt-5 font-display text-xl font-semibold text-ink">
              {f.title}
            </h3>
            <p className="mt-2 font-display text-[15px] leading-relaxed text-ink-soft">
              {f.body}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
