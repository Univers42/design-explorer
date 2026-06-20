import { Reveal } from "@/components/Reveal"
import { useParallaxOffset } from "@/lib/useParallax"

const CAPABILITIES = [
  {
    k: "01",
    t: "Brand & Identity",
    d: "Names, marks, voice and visual worlds with the gravity to outlast a season.",
  },
  {
    k: "02",
    t: "Digital Experience",
    d: "Sites and products engineered as cinema — scroll-driven, performant, alive.",
  },
  {
    k: "03",
    t: "Motion & Film",
    d: "Title sequences, launch films and looping atmospheres that set the mood.",
  },
  {
    k: "04",
    t: "Story Systems",
    d: "Design systems and content frameworks so your narrative scales without fraying.",
  },
]

function FloatCard({
  k,
  t,
  d,
  speed,
}: {
  k: string
  t: string
  d: string
  speed: number
}) {
  const { ref, offset } = useParallaxOffset(speed)
  return (
    <div ref={ref} style={{ transform: `translateY(${offset}px)` }}>
      <Reveal>
        <article className="group relative h-full overflow-hidden rounded-2xl border border-black/10 bg-white p-8 transition-all duration-500 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_24px_60px_-24px_rgba(184,116,58,0.5)]">
          <div className="font-serif text-5xl text-accent/30 transition-colors group-hover:text-accent/60">
            {k}
          </div>
          <h3 className="mt-4 font-serif text-2xl text-[#0b0a08]">{t}</h3>
          <p className="mt-3 text-sm leading-relaxed text-[#6f6f6f]">{d}</p>
        </article>
      </Reveal>
    </div>
  )
}

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-[#f6f4ef] py-28 sm:py-36">
      {/* faint parallax wordmark in the back */}
      <div
        aria-hidden
        className="animate-drift-rev pointer-events-none absolute -right-20 top-1/3 select-none font-serif text-[20vw] leading-none text-black/[0.03]"
      >
        studio
      </div>

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8">
        <div className="max-w-3xl">
          <Reveal>
            <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-accent">
              <span className="h-px w-10 bg-accent" />
              The Studio
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-6 font-serif text-4xl tracking-display text-[#0b0a08] sm:text-6xl">
              A small studio with a
              <span className="italic text-[#6f6f6f]"> long memory.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#6f6f6f]">
              Aethera is a creative studio for brilliant minds and fearless
              makers. We move between disciplines so your story stays whole — one
              continuous narrative, from first idea to the eternal.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITIES.map((c, i) => (
            <FloatCard
              key={c.k}
              {...c}
              speed={i % 2 === 0 ? 0.06 : 0.12}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
