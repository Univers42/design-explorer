import { Wand2, BookOpen, Boxes, Leaf, Palette, MessagesSquare } from "lucide-react"
import { Reveal } from "./Reveal"

const FEATURES = [
  {
    icon: Wand2,
    title: "Processing",
    body: "Describe a vibe in plain words and Bloom whips up arrangements, palettes and care plans in seconds.",
    tint: "clay-grape",
    light: false,
  },
  {
    icon: Boxes,
    title: "3D Sculpting",
    body: "Sculpt puffy, structural plant builds you can spin, resize and export for any installation.",
    tint: "clay-sky",
    light: true,
  },
  {
    icon: BookOpen,
    title: "Growth Archive",
    body: "Every idea is saved to a living archive that learns your taste and gets friendlier over time.",
    tint: "clay-mint",
    light: true,
  },
  {
    icon: Palette,
    title: "Color Companion",
    body: "Pastel-perfect palettes pulled from your photos, season or mood — always tactile, never harsh.",
    tint: "clay-peach",
    light: true,
  },
  {
    icon: Leaf,
    title: "Care Coach",
    body: "Watering, light and feeding reminders so your real-world blooms thrive as much as the digital ones.",
    tint: "clay-lemon",
    light: true,
  },
  {
    icon: MessagesSquare,
    title: "Friendly Chat",
    body: "A warm, patient assistant that explains the why behind every suggestion — no jargon, ever.",
    tint: "clay-bubble",
    light: false,
  },
]

export function Features() {
  return (
    <section id="features" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          <span className="clay-pill mb-4 inline-block px-4 py-1.5 font-display text-xs font-semibold uppercase tracking-widest text-[color:var(--color-grape)]">
            What Bloom does
          </span>
          <h2 className="font-display text-4xl font-semibold sm:text-5xl">
            A whole studio that feels like{" "}
            <span className="italic text-grad">soft clay</span>
          </h2>
          <p className="mt-4 text-lg text-[color:var(--color-ink-soft)]">
            Every tool is squishy, friendly and made to be poked. Tap anything —
            it answers with a gentle bounce.
          </p>
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.06}>
              <article className="clay clay-press group h-full cursor-default p-7">
                <span
                  className={`${f.tint} mb-5 flex size-14 items-center justify-center rounded-2xl ${
                    f.light ? "clay-tint" : ""
                  }`}
                >
                  <f.icon
                    className={`size-7 ${
                      f.light ? "text-[color:var(--color-ink)]" : "text-white"
                    }`}
                  />
                </span>
                <h3 className="font-display text-xl font-semibold">{f.title}</h3>
                <p className="mt-2 text-[color:var(--color-ink-soft)]">{f.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
