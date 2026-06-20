import {
  Sun,
  BatteryCharging,
  Gauge,
  LineChart,
  Leaf,
  ShieldCheck,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { FadeDown } from "@/components/FadeDown"

type Feature = { icon: LucideIcon; title: string; desc: string }

const features: Feature[] = [
  {
    icon: Sun,
    title: "Smart solar design",
    desc: "We model your roof, shading and usage to size the perfect system — down to the panel.",
  },
  {
    icon: BatteryCharging,
    title: "Battery automation",
    desc: "Store the sun and discharge it when tariffs peak. Naturecore schedules it automatically.",
  },
  {
    icon: Gauge,
    title: "Live monitoring",
    desc: "Track generation, consumption and savings in real time, from any device.",
  },
  {
    icon: LineChart,
    title: "Honest forecasts",
    desc: "See payback period, lifetime savings and carbon offset before you spend a cent.",
  },
  {
    icon: Leaf,
    title: "Carbon reporting",
    desc: "Quantify your impact with exportable reports — perfect for businesses and grants.",
  },
  {
    icon: ShieldCheck,
    title: "Vetted installers",
    desc: "Every installer in our marketplace is licensed, insured and rated by real customers.",
  },
]

export function Features() {
  return (
    <section id="features" className="scroll-mt-24 px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <FadeDown>
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-primary">
            Why Naturecore
          </p>
        </FadeDown>
        <FadeDown delay={0.1}>
          <h2 className="mt-3 max-w-2xl text-4xl font-bold tracking-tight-custom md:text-5xl">
            Everything you need to go renewable
          </h2>
        </FadeDown>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <FadeDown key={f.title} delay={(i % 3) * 0.08}>
              <div className="h-full rounded-2xl border border-border bg-card p-6 shadow-sm transition-shadow duration-300 hover:shadow-md">
                <div className="grid size-11 place-items-center rounded-xl bg-secondary text-primary">
                  <f.icon className="size-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {f.desc}
                </p>
              </div>
            </FadeDown>
          ))}
        </div>
      </div>
    </section>
  )
}
