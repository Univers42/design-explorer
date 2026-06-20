import { useState } from "react"
import {
  Radar,
  PenLine,
  Repeat,
  CalendarCheck,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react"
import { FEATURES, type Feature } from "@/data"
import { SectionHeading } from "./SectionHeading"
import { Reveal } from "./Reveal"

const ICONS: Record<Feature["icon"], LucideIcon> = {
  radar: Radar,
  pen: PenLine,
  repeat: Repeat,
  calendar: CalendarCheck,
  shield: ShieldCheck,
  spark: Sparkles,
}

function Card({ f, i }: { f: Feature; i: number }) {
  const Icon = ICONS[f.icon]
  const [pos, setPos] = useState({ x: 50, y: 50 })

  return (
    <Reveal delay={(i % 3) * 80}>
      <div
        onPointerMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect()
          setPos({
            x: ((e.clientX - r.left) / r.width) * 100,
            y: ((e.clientY - r.top) / r.height) * 100,
          })
        }}
        className="tactile group relative h-full overflow-hidden rounded-2xl border border-line bg-white/80 p-6 shadow-[0_1px_2px_rgba(16,24,32,0.04)] backdrop-blur-sm hover:border-line-strong hover:shadow-[0_18px_40px_rgba(16,24,32,0.1)]"
      >
        {/* cursor-following spotlight (gesture-responsive) */}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
          style={{
            background: `radial-gradient(220px circle at ${pos.x}% ${pos.y}%, rgba(54,140,251,0.1), transparent 70%)`,
          }}
        />
        <div className="relative">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[rgba(54,140,251,0.14)] to-[rgba(255,235,133,0.18)] text-accent transition-transform duration-150 group-hover:-rotate-6 group-hover:scale-110">
            <Icon className="size-5" />
          </div>
          <h3
            className="mt-4 text-lg text-ink"
            style={{ fontFamily: "var(--font-sans)", fontWeight: 600 }}
          >
            {f.title}
          </h3>
          <p
            className="mt-2 text-sm leading-relaxed text-ink-soft/80"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            {f.body}
          </p>
        </div>
      </div>
    </Reveal>
  )
}

export function Features() {
  return (
    <section id="product" className="relative mx-auto max-w-[1110px] scroll-mt-24 px-6 py-24">
      <SectionHeading
        eyebrow="The product"
        title="One agent. The whole"
        accent="outbound motion."
        sub="EcoVolta V2 owns every step from cold list to booked call — and every surface responds the moment you touch it."
      />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f, i) => (
          <Card key={f.title} f={f} i={i} />
        ))}
      </div>
    </section>
  )
}
