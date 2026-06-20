import { Compass, Sparkles, Layers, Bell, Zap, Globe2 } from "lucide-react"
import { FadeUp } from "@/components/FadeUp"

const features = [
  {
    icon: Compass,
    title: "Curated discovery",
    body: "A daily aurora of stories, tools and ideas — hand-tuned to the things that make you wonder.",
  },
  {
    icon: Sparkles,
    title: "Iridescent feed",
    body: "A living, color-shifting feed that surfaces signal over noise across every field you follow.",
  },
  {
    icon: Layers,
    title: "Deep collections",
    body: "Save, layer and remix anything into beautiful collections you can revisit or share.",
  },
  {
    icon: Bell,
    title: "Quiet alerts",
    body: "Gentle, batched notifications. We never buzz you for the sake of it — only when it matters.",
  },
  {
    icon: Zap,
    title: "Instant search",
    body: "Search the entire archive in milliseconds, with semantic matches that read your intent.",
  },
  {
    icon: Globe2,
    title: "Everywhere you are",
    body: "Web, mobile and inbox stay perfectly in sync, so your curiosity follows you anywhere.",
  },
]

export function Features() {
  return (
    <section
      id="features"
      className="relative mx-auto max-w-6xl px-6 py-28 md:py-36"
    >
      <FadeUp className="mx-auto max-w-2xl text-center">
        <span className="text-sm font-semibold uppercase tracking-[0.2em] text-aurora-cyan">
          Features
        </span>
        <h2 className="font-display mt-4 text-4xl leading-tight md:text-5xl">
          Everything a <span className="text-aurora italic">curious</span> mind
          needs
        </h2>
        <p className="mt-4 text-base text-muted-foreground">
          Asme blends discovery, depth and delight into one luminous, calm
          surface.
        </p>
      </FadeUp>

      <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f, i) => {
          const Icon = f.icon
          return (
            <FadeUp key={f.title} delay={i * 0.06}>
              <div className="liquid-glass iridescent group h-full rounded-3xl p-7 transition-transform duration-300 hover:-translate-y-1">
                <div className="mb-5 inline-flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-aurora-violet/40 to-aurora-cyan/30 text-white">
                  <Icon size={22} />
                </div>
                <h3 className="text-lg font-semibold text-white">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {f.body}
                </p>
              </div>
            </FadeUp>
          )
        })}
      </div>
    </section>
  )
}
