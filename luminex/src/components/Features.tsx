import { Sparkles, Film, Palette, Layers, Users, Download } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { FadeUp } from "@/components/FadeUp"

type Feature = { icon: LucideIcon; title: string; desc: string }

const features: Feature[] = [
  {
    icon: Sparkles,
    title: "Text-to-shot",
    desc: "Describe camera, lighting and motion in plain language. Luminex renders the shot in seconds.",
  },
  {
    icon: Film,
    title: "Timeline editor",
    desc: "Trim, re-cut and extend generated clips on a familiar timeline — no re-rolls from scratch.",
  },
  {
    icon: Palette,
    title: "Style presets",
    desc: "30+ cinematic looks, or train your own. Apply a grade across an entire sequence in one click.",
  },
  {
    icon: Layers,
    title: "Brand kit",
    desc: "Lock fonts, colours and logos so every export stays perfectly on-brand.",
  },
  {
    icon: Users,
    title: "Real-time collab",
    desc: "Comment, version and edit together — your whole team in one project, live.",
  },
  {
    icon: Download,
    title: "4K export",
    desc: "Ship broadcast-ready, watermark-free video with high-bitrate codecs for ads and film.",
  },
]

export function Features() {
  return (
    <section id="features" className="scroll-mt-24 px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <FadeUp>
          <p className="text-sm font-semibold uppercase tracking-[0.15em] text-pink">
            The studio
          </p>
          <h2 className="mt-3 max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">
            Everything you need, from prompt to premiere
          </h2>
        </FadeUp>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <FadeUp key={f.title} delay={(i % 3) * 0.08}>
              <div className="group h-full rounded-2xl glass p-6 transition-colors hover:border-white/20">
                <div className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-pink/20 to-blue/20 text-pink">
                  <f.icon className="size-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  {f.desc}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
