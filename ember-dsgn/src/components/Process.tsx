import { FadeUp } from "./FadeUp"

const STEPS = [
  {
    no: "01",
    title: "Spark",
    body: "A deep discovery sprint. We interrogate the brand, the market and the ambition until a single idea catches.",
  },
  {
    no: "02",
    title: "Forge",
    body: "Concepts pushed to extremes. We design in bold contrasts, then refine the strongest direction into a system.",
  },
  {
    no: "03",
    title: "Temper",
    body: "Motion, detail and craft. Every state, transition and edge case is considered and pressure-tested.",
  },
  {
    no: "04",
    title: "Ignite",
    body: "We ship, hand off pristine files, and stay on as your partner for the launch and everything after.",
  },
]

const STATS = [
  { value: "60+", label: "Brands shaped" },
  { value: "12", label: "Design awards" },
  { value: "4wk", label: "Avg. sprint" },
  { value: "98%", label: "Client return rate" },
]

export function Process() {
  return (
    <section id="process" className="relative bg-black py-24 md:py-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <FadeUp className="mb-14 max-w-3xl">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-ember">
            How we work
          </span>
          <h2 className="mt-4 text-4xl font-[900] uppercase leading-[0.95] tracking-tighter text-white md:text-6xl">
            The primal, made powerful.
          </h2>
        </FadeUp>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <FadeUp key={s.no} delay={i * 0.08} className="h-full">
              <div className="group flex h-full flex-col gap-4 bg-card p-7 transition-colors hover:bg-[#141414]">
                <span className="text-5xl font-[900] text-white/15 transition-colors group-hover:text-ember/70">
                  {s.no}
                </span>
                <h3 className="text-xl font-bold uppercase tracking-tight text-white">
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {s.body}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-px grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-white/10 bg-white/10 md:grid-cols-4">
          {STATS.map((s, i) => (
            <FadeUp key={s.label} delay={i * 0.06}>
              <div className="bg-card p-7 text-center">
                <div className="text-4xl font-[900] tracking-tight text-ember md:text-5xl">
                  {s.value}
                </div>
                <div className="mt-2 text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                  {s.label}
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
