import { Flame, MousePointerClick, PenTool, Sparkles } from "lucide-react"
import { FadeUp } from "./FadeUp"

const SERVICES = [
  {
    icon: Flame,
    title: "Brand Identity",
    body: "Logos, marks and full visual systems forged from bold contrast — built to feel inevitable.",
    tags: ["Logo", "Guidelines", "Naming"],
  },
  {
    icon: Sparkles,
    title: "Motion & Film",
    body: "Meaningful motion that gives a brand a pulse — cinematic loops, title sequences, product reveals.",
    tags: ["Title Design", "Loops", "3D"],
  },
  {
    icon: PenTool,
    title: "Art Direction",
    body: "A single guiding vision across every touchpoint, from campaign to packaging to pixel.",
    tags: ["Campaign", "Editorial", "Concept"],
  },
  {
    icon: MousePointerClick,
    title: "Web Experience",
    body: "Immersive, performant sites where typography, interaction and story move as one.",
    tags: ["Design", "Build", "Interaction"],
  },
]

export function Services() {
  return (
    <section id="services" className="relative bg-black py-24 md:py-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <FadeUp className="mb-14 max-w-3xl">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-ember">
            What we do
          </span>
          <h2 className="mt-4 text-4xl font-[900] uppercase leading-[0.95] tracking-tighter text-white md:text-6xl">
            Capabilities forged in the fire.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
            We are a small studio with an outsized output. Every engagement is
            led by a founder and built to ship.
          </p>
        </FadeUp>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <FadeUp key={s.title} delay={i * 0.08} className="h-full">
              <div className="group flex h-full flex-col gap-5 bg-card p-7 transition-colors duration-300 hover:bg-[#141414]">
                <div className="flex size-11 items-center justify-center rounded-sm border border-white/10 bg-black text-ember transition-colors group-hover:border-ember/50">
                  <s.icon className="size-5" />
                </div>
                <h3 className="text-xl font-bold tracking-tight text-white">
                  {s.title}
                </h3>
                <p className="flex-grow text-sm leading-relaxed text-muted-foreground">
                  {s.body}
                </p>
                <div className="flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-sm border border-white/10 px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-white/50"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
