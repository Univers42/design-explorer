import { Sprout, Recycle, FlaskConical, HandHeart } from "lucide-react"
import { STATS } from "@/data"
import { Reveal } from "./Reveal"
import { Daisy } from "./Daisy"

const PILLARS = [
  {
    icon: Sprout,
    title: "Rewilded land",
    body: "We farm by un-farming — letting fields run wild so daisies, bees and soil all flourish together.",
  },
  {
    icon: FlaskConical,
    title: "Living distillation",
    body: "Cold enfleurage captures the true breath of the bloom. No heat, no solvents, no shortcuts.",
  },
  {
    icon: Recycle,
    title: "Nothing wasted",
    body: "Recycled glass, cork stoppers and seed-paper wrap you can plant. The bottle gives back to the earth.",
  },
  {
    icon: HandHeart,
    title: "Made by hands",
    body: "Every batch is poured, capped and labelled by the small team that grows the flowers.",
  },
]

export function Field() {
  return (
    <section id="field" className="relative overflow-hidden bg-cream py-24 sm:py-32">
      <Daisy className="anim-drift pointer-events-none absolute -left-10 top-20 h-40 w-40 opacity-20" />
      <Daisy className="anim-sway pointer-events-none absolute -right-8 bottom-24 h-32 w-32 opacity-20" />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-moss">
            From our field to your skin
          </p>
          <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-medium text-forest-deep">
            Perfume that remembers it was once a flower.
          </h2>
          <p className="mt-5 text-lg text-bark/70">
            Most fragrance is built in a lab. Ours is grown in a meadow, picked
            at dawn and bottled before the dew has dried. Here's what that means.
          </p>
        </Reveal>

        {/* pillars */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, i) => (
            <Reveal key={p.title} delay={i * 90}>
              <div className="group h-full rounded-[1.75rem] border border-forest/12 bg-petal p-7 soft-shadow transition-all hover:-translate-y-1 hover:shadow-leaf">
                <div className="flex h-14 w-14 items-center justify-center rounded-[1.25rem] bg-sage/50 text-forest transition-colors group-hover:bg-pollen group-hover:text-bark">
                  <p.icon className="h-7 w-7" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-forest-deep">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-bark/65">
                  {p.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* stats band — organic pebble */}
        <Reveal delay={120}>
          <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-[2rem] border border-forest/15 bg-forest/15 sm:grid-cols-4">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="flex flex-col items-center justify-center bg-forest px-4 py-8 text-center text-petal"
              >
                <span className="font-display text-4xl font-semibold text-pollen sm:text-5xl">
                  {s.value}
                </span>
                <span className="mt-1 text-xs uppercase tracking-widest text-petal/75">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
