import { Reveal } from "./Reveal"

const STEPS = [
  {
    n: "01",
    tag: "capture",
    title: "Hit record",
    body: "Walk through your process once. Script watches every click, field and decision in the background.",
    tone: "var(--color-primary)",
  },
  {
    n: "02",
    tag: "compose",
    title: "Auto-compose",
    body: "Steps are stitched into a clean manual with screenshots, copy and branching — no formatting required.",
    tone: "var(--color-accent)",
  },
  {
    n: "03",
    tag: "share",
    title: "Share the tile",
    body: "Drop the playbook into any tile. New hires follow it live and tick steps off as they go.",
    tone: "var(--color-amber)",
  },
]

export default function Workflow() {
  return (
    <section id="workflow" className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="step-tag text-[color:var(--color-accent)]">
            // three tiles, zero friction
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--color-ink)] sm:text-4xl">
            From scattered steps to a living playbook
          </h2>
        </Reveal>

        <div className="relative mt-12 grid grid-cols-1 gap-[var(--bento-gap)] md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal
              key={s.n}
              delay={i * 0.1}
              className="bento bento-hover flex flex-col p-7"
            >
              <div className="flex items-center justify-between">
                <span
                  className="font-mono text-3xl font-bold"
                  style={{ color: s.tone }}
                >
                  {s.n}
                </span>
                <span className="step-tag rounded-full bg-[var(--color-page)] px-2.5 py-1 text-[var(--color-ink-soft)]">
                  {s.tag}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-bold tracking-tight text-[var(--color-ink)]">
                {s.title}
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[var(--color-ink-soft)]">
                {s.body}
              </p>
              <div
                className="mt-6 h-1 w-full overflow-hidden rounded-full bg-[var(--color-page)]"
                aria-hidden
              >
                <span
                  className="block h-full rounded-full"
                  style={{
                    width: `${(i + 1) * 33}%`,
                    background: s.tone,
                  }}
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
