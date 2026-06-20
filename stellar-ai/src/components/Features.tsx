import { useRef, type MouseEvent } from "react"
import {
  Workflow,
  Zap,
  ShieldCheck,
  GitBranch,
  Gauge,
  Plug,
} from "lucide-react"
import { Reveal } from "@/components/Reveal"
import { cn } from "@/lib/utils"

const FEATURES = [
  {
    icon: Workflow,
    title: "Visual automations",
    body: "Drag, drop and connect steps. Every node snaps into place with instant feedback.",
    tint: "text-ai",
  },
  {
    icon: Zap,
    title: "Instant actions",
    body: "Trigger workflows from any tool. Sub-100ms acknowledgements keep you in flow.",
    tint: "text-amber",
  },
  {
    icon: Plug,
    title: "200+ integrations",
    body: "Sync with Slack, Notion, Linear, GitHub and the rest of your stack in a click.",
    tint: "text-success",
  },
  {
    icon: GitBranch,
    title: "Branching logic",
    body: "Build conditional paths visually with live previews of every branch.",
    tint: "text-ai",
  },
  {
    icon: Gauge,
    title: "Real-time metrics",
    body: "Watch throughput, accuracy and cost update the moment your agents run.",
    tint: "text-amber",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise-grade",
    body: "SOC 2, SSO and granular roles. Security that fades into the background.",
    tint: "text-success",
  },
]

export function Features() {
  return (
    <section id="features" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="font-mono-label text-[11px] text-ai">
            Capabilities
          </span>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-5xl">
            Built for hands that move fast
          </h2>
          <p className="mt-4 text-lg text-zinc-600">
            Every surface responds. Hover, press and drag with tactile feedback
            that tells you exactly what happened.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 60}>
              <TiltCard>
                <span
                  className={cn(
                    "pop mb-5 grid size-12 place-items-center rounded-2xl bg-secondary",
                    f.tint
                  )}
                >
                  <f.icon className="size-6" />
                </span>
                <h3 className="text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-zinc-600">
                  {f.body}
                </p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

/* Cursor-tracking tilt — the card subtly rotates toward the pointer (3D press feel). */
function TiltCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement | null>(null)

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `perspective(800px) rotateX(${-py * 6}deg) rotateY(${px * 6}deg) translateY(-4px)`
  }
  const reset = () => {
    const el = ref.current
    if (el) el.style.transform = ""
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className="sheen group h-full cursor-default rounded-3xl border border-border bg-white p-7 transition-[transform,box-shadow,border-color] duration-200 ease-out will-change-transform hover:border-zinc-300 hover:shadow-[0_24px_50px_-30px_rgba(0,0,0,0.4)]"
    >
      {children}
    </div>
  )
}
