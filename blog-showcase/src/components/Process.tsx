import { Aperture, Wand2, Layers, Send } from "lucide-react"
import { FadeUp } from "@/components/FadeUp"

const STEPS = [
  {
    icon: Aperture,
    title: "Capture",
    body: "Chase the light. Every frame begins as a seed — a moment noticed, never forced.",
    color: "var(--color-chloro)",
  },
  {
    icon: Layers,
    title: "Cultivate",
    body: "Cull and sequence. The strongest images are left to grow; the rest return to the soil.",
    color: "var(--color-biolum)",
  },
  {
    icon: Wand2,
    title: "Develop",
    body: "Colour-grade for mood, not trend. A consistent palette is a living signature.",
    color: "var(--color-bloom)",
  },
  {
    icon: Send,
    title: "Share",
    body: "Pair each photo with the story behind it, then release it into the wild.",
    color: "var(--color-petal)",
  },
]

export function Process() {
  return (
    <section id="process" className="px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <FadeUp>
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-pod bg-membrane/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-spore">
              Process
            </span>
            <h2 className="mt-4 font-display text-4xl font-medium leading-[1.05] tracking-[-0.025em] text-sap md:text-5xl">
              How a photo <span className="bio-gradient-text">grows</span>
            </h2>
          </div>
        </FadeUp>

        <div className="relative mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <FadeUp key={s.title} delay={0.06 * i}>
              <div className="cell-surface group relative h-full overflow-hidden rounded-cell p-7 transition-all duration-500 hover:-translate-y-1.5">
                <span className="font-display text-sm font-bold text-lichen">
                  0{i + 1}
                </span>
                <div
                  className="mt-4 grid size-14 place-items-center rounded-2xl transition-transform duration-500 group-hover:scale-110"
                  style={{
                    background: `color-mix(in oklab, ${s.color} 18%, transparent)`,
                    color: s.color,
                  }}
                >
                  <s.icon className="size-6 breathe" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-sap">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-fern">
                  {s.body}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
