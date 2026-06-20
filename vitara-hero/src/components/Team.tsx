import { Reveal } from "./Reveal"

const TEAM = [
  { name: "Dr. Amara Okafor", role: "Chief Medical Officer", init: "AO", tint: "var(--color-soft-blue-tint)", accent: "var(--color-soft-blue)" },
  { name: "Dr. Leo Marchetti", role: "Head of Preventive Care", init: "LM", tint: "var(--color-soft-green-tint)", accent: "var(--color-soft-green)" },
  { name: "Priya Nair", role: "VP, AI & Data Science", init: "PN", tint: "var(--color-soft-violet-tint)", accent: "var(--color-soft-violet)" },
  { name: "Dr. Sofia Reyes", role: "Director of Patient Insight", init: "SR", tint: "var(--color-soft-pink-tint)", accent: "var(--color-soft-pink)" },
]

const STATS = [
  { value: "98.4%", label: "Triage accuracy" },
  { value: "2.1M+", label: "Insights generated" },
  { value: "<3 min", label: "To first plan" },
  { value: "AA+", label: "WCAG contrast" },
]

export function Team() {
  return (
    <section id="team" className="px-6 py-20 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="mb-12 max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-soft-pink">
              Team
            </p>
            <h2 className="font-serif text-3xl font-bold leading-[1.05] text-ink md:text-5xl">
              Clinicians and data scientists, together
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((m, i) => (
            <Reveal key={m.name} delay={i * 0.06}>
              <article className="soft-raised group h-full rounded-[1.75rem] p-7 text-center transition-soft hover:-translate-y-1">
                <span
                  className="mx-auto grid size-20 place-items-center rounded-full soft-inset font-serif text-2xl font-bold transition-soft"
                  style={{ color: m.accent, background: m.tint }}
                >
                  {m.init}
                </span>
                <h3 className="mt-5 font-serif text-lg font-bold text-ink">
                  {m.name}
                </h3>
                <p className="mt-1 text-sm text-ink-mute">{m.role}</p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Stats strip — inset, evolved soft surface */}
        <Reveal delay={0.1}>
          <div className="mt-8 grid gap-4 rounded-[2rem] soft-inset px-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <p className="font-serif text-3xl font-bold text-ink md:text-4xl">
                  {s.value}
                </p>
                <p className="mt-1 text-sm text-ink-mute">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
