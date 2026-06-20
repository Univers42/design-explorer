import { useRef } from "react"
import { Reveal } from "@/components/motion"
import { FEATURES, type Feature } from "@/data"
import { cn } from "@/lib/utils"

const ACCENT: Record<Feature["accent"], string> = {
  violet: "var(--violet)",
  cyan: "var(--cyan)",
  magenta: "var(--magenta)",
  lime: "var(--lime)",
}

function FeatureCard({ f, i }: { f: Feature; i: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const color = ACCENT[f.accent]
  const Icon = f.icon

  // pointer-tracked glow position
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty("--mx", `${e.clientX - r.left}px`)
    el.style.setProperty("--my", `${e.clientY - r.top}px`)
  }

  return (
    <Reveal delay={(i % 3) * 90}>
      <div
        ref={ref}
        onMouseMove={onMove}
        className="lift group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-card/60 p-7"
      >
        {/* cursor-follow glow */}
        <div
          className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(240px circle at var(--mx,50%) var(--my,0%), ${color}22, transparent 70%)`,
          }}
          aria-hidden
        />
        <span
          className="grid size-12 place-items-center rounded-2xl border border-white/10 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
          style={{ background: `${color}1a`, color }}
        >
          <Icon className="size-6" />
        </span>
        <h3 className="font-display mt-5 text-xl font-semibold">{f.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.body}</p>
        <span
          className="mt-5 block h-px w-0 transition-all duration-500 group-hover:w-full"
          style={{ background: color }}
        />
      </div>
    </Reveal>
  )
}

export function Features() {
  return (
    <section id="features" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan">
            Capabilities
          </span>
          <h2 className="font-display mt-4 text-balance text-4xl font-bold tracking-tight sm:text-5xl">
            Everything you need to{" "}
            <span className="text-gradient-static">automate without limits</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            From the first trigger to the final approval, Flowmotion keeps work
            moving — and lets you see every step in motion.
          </p>
        </Reveal>

        <div
          className={cn(
            "mt-14 grid gap-5",
            "sm:grid-cols-2 lg:grid-cols-3"
          )}
        >
          {FEATURES.map((f, i) => (
            <FeatureCard key={f.title} f={f} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
