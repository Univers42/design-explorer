import { Reveal } from "./Reveal"

const STEPS = [
  {
    n: "01",
    title: "Tell Bloom your dream",
    body: "Type a wish — \"a cozy desk jungle\" — or drop a photo. The assistant asks one friendly question, then gets to work.",
    emoji: "💬",
    tint: "clay-lilac",
  },
  {
    n: "02",
    title: "Watch it take shape",
    body: "Layouts, palettes and 3D structures bloom on the canvas. Nudge anything; it springs into place.",
    emoji: "🪄",
    tint: "clay-sky",
  },
  {
    n: "03",
    title: "Grow it for real",
    body: "Export the build, save it to your archive and follow the care coach so your plants thrive at home.",
    emoji: "🌿",
    tint: "clay-mint",
  },
]

export function Studio() {
  return (
    <section id="studio" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          <span className="clay-pill mb-4 inline-block px-4 py-1.5 font-display text-xs font-semibold uppercase tracking-widest text-[color:var(--color-bubble)]">
            How it works
          </span>
          <h2 className="font-display text-4xl font-semibold sm:text-5xl">
            Three squishy steps to a{" "}
            <span className="italic text-grad">living design</span>
          </h2>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08}>
              <article className="clay clay-press h-full cursor-default p-7 text-center">
                <div
                  className={`clay-tint ${s.tint} mx-auto mb-5 flex size-20 items-center justify-center rounded-[1.8rem] text-4xl`}
                >
                  {s.emoji}
                </div>
                <span className="font-display text-sm font-bold tracking-widest text-[color:var(--color-grape)]">
                  {s.n}
                </span>
                <h3 className="mt-1 font-display text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-[color:var(--color-ink-soft)]">{s.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
