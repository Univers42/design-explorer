import { Workflow, Gauge, Layers, Sparkles, Shield, Wand2 } from "lucide-react"
import { Reveal } from "./Reveal"

const FEATURES = [
  {
    icon: Workflow,
    title: "Flow that follows you",
    body: "Boards, docs and timelines glide between views with motion that keeps your place — never a jarring reload.",
  },
  {
    icon: Gauge,
    title: "60ms interactions",
    body: "Every tap, drag and toggle responds in under a frame. Speed you can feel turns work into momentum.",
  },
  {
    icon: Layers,
    title: "Layered context",
    body: "Parallax detail panels surface exactly the context you need, then slide away the instant you're done.",
  },
  {
    icon: Wand2,
    title: "Smart entrances",
    body: "New tasks, replies and updates animate in so nothing ever surprises you — change feels natural.",
  },
  {
    icon: Shield,
    title: "Calm by default",
    body: "Reduced-motion aware, accessible, and quiet until it matters. Slate respects your focus.",
  },
  {
    icon: Sparkles,
    title: "Ideas that grow",
    body: "Capture a spark and watch it branch into plans, owners and timelines — your smartest ideas, in motion.",
  },
]

export function Features() {
  return (
    <section id="approach" className="relative bg-[#070a12] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs uppercase tracking-[0.25em] text-accent/80">Our approach</span>
          <h2 className="mt-4 text-3xl font-light tracking-tight text-white sm:text-4xl md:text-5xl">
            Software that <span className="text-motion-gradient">moves with you</span>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-white/55">
            Motion isn't decoration in Slate — it's how the work makes sense. Every transition tells you where things went.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 90} as="article">
              <div className="glass-panel group h-full rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-white/20">
                <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/30 to-accent/20 text-white transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <f.icon size={22} />
                </div>
                <h3 className="text-lg font-normal text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{f.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
