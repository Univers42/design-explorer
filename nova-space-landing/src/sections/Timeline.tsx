import { Reveal } from "@/components/Reveal"

const MILESTONES = [
  {
    year: "1976",
    title: "First ignition",
    text: "A single-engine test article clears the tower at the Cape. The story begins.",
  },
  {
    year: "1989",
    title: "Heavy-lift era",
    text: "The first NOVA heavy variant places a 22-tonne payload into low Earth orbit.",
  },
  {
    year: "2004",
    title: "Reusability",
    text: "First-stage recovery turns a one-way trip into a returning chapter.",
  },
  {
    year: "2018",
    title: "Beyond the belt",
    text: "A NOVA kick stage carries instruments past the asteroid belt for the first time.",
  },
  {
    year: "2026",
    title: "The next page",
    text: "Crewed deep-space architecture enters final qualification. The story continues.",
  },
]

/** Timeline progression — a textbook Storytelling-Driven device. */
export function Timeline() {
  return (
    <section
      id="timeline"
      className="relative mx-auto w-full max-w-7xl scroll-mt-24 px-6 py-24 md:px-8 md:py-32"
    >
      <Reveal from="up">
        <div className="mb-4 flex items-center gap-4 font-body text-xs uppercase tracking-[0.35em] text-muted-foreground">
          <span className="text-foreground">Interlude</span>
          <span className="h-px w-12 div-line" />
          <span>Fifty Years, One Arc</span>
        </div>
      </Reveal>
      <Reveal from="up" delay={80}>
        <h2 className="max-w-3xl font-display text-3xl font-extralight uppercase leading-[0.95] tracking-tighter md:text-6xl">
          A story told in
          <br />
          <span className="ml-[1.5em] md:ml-[3.5em]">launches.</span>
        </h2>
      </Reveal>

      <div className="mt-16 border-t border-nav-border">
        {MILESTONES.map((m, i) => (
          <Reveal key={m.year} from="up" delay={i * 90}>
            <div className="group grid grid-cols-[5rem_1fr] items-start gap-4 border-b border-nav-border py-7 transition-colors hover:bg-foreground/[0.02] md:grid-cols-[10rem_1fr] md:gap-10">
              <div className="font-display text-2xl font-bold tracking-tight text-foreground md:text-4xl">
                {m.year}
              </div>
              <div>
                <h3 className="font-display text-lg font-medium text-foreground md:text-2xl">
                  {m.title}
                </h3>
                <p className="mt-1 max-w-2xl font-body text-sm leading-relaxed text-muted-foreground md:text-base">
                  {m.text}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
