import { Feather, Gauge, Layers, Palette, Wrench, ShieldCheck } from "lucide-react"
import { Reveal } from "./Reveal"

const FEATURES = [
  {
    icon: Gauge,
    title: "Weighty motion",
    body: "Spring physics tuned to feel like real mechanisms — needles that settle, dials that ease, dots that bounce with mass.",
  },
  {
    icon: Layers,
    title: "Real materials",
    body: "Brushed metal, aged leather, frosted glass and embossed brass — built with multi-layer shadows and 8-stop gradients.",
  },
  {
    icon: Feather,
    title: "Featherweight",
    body: "The whole runtime is under 4kb gzipped. No image assets — every texture is pure CSS and inline SVG.",
  },
  {
    icon: Palette,
    title: "Theme tokens",
    body: "Swap the brass for chrome, the walnut for slate. Every surface is driven by CSS variables you can override.",
  },
  {
    icon: Wrench,
    title: "Zero config",
    body: "Drop <LoadingScreen onComplete={...} /> at the root and you are done. Works with React 18 and 19.",
  },
  {
    icon: ShieldCheck,
    title: "Accessible",
    body: "Respects prefers-reduced-motion, announces progress to screen readers, and never traps focus.",
  },
]

export function Features() {
  return (
    <section id="features" className="px-3 py-20 md:px-6 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-12 max-w-2xl">
            <span className="brushed inset-well mb-4 inline-block rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-leather-dark">
              The craft
            </span>
            <h2 className="emboss-brass font-serif text-4xl italic text-brass-light md:text-6xl">
              Built like a physical instrument
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.05}>
              <div className="leather grain raise tactile flex h-full flex-col rounded-tactile p-6">
                <span className="brass bevel-brass mb-5 flex h-12 w-12 items-center justify-center rounded-xl text-walnut">
                  <f.icon className="size-6" />
                </span>
                <h3 className="emboss-brass font-serif text-2xl italic text-brass-light">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-parchment/75">
                  {f.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
