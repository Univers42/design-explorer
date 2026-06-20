import { ArrowRight } from "lucide-react"
import { Reveal, CountUp } from "@/components/motion"
import { STEPS, STATS } from "@/data"

export function HowItWorks() {
  return (
    <section id="how" className="relative scroll-mt-24 overflow-hidden py-24 sm:py-32">
      <div className="blob blob-violet drift-a left-[-10%] top-[10%] h-[34vw] w-[34vw] opacity-50" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-4">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-magenta">
            How it works
          </span>
          <h2 className="font-display mt-4 text-balance text-4xl font-bold tracking-tight sm:text-5xl">
            From idea to autopilot in{" "}
            <span className="text-gradient-static">three moves</span>
          </h2>
        </Reveal>

        {/* connected steps */}
        <div className="relative mt-16 grid gap-6 md:grid-cols-3">
          <div
            className="absolute left-0 right-0 top-12 hidden h-px md:block"
            style={{
              background:
                "linear-gradient(90deg,transparent,var(--cyan),var(--violet),var(--magenta),transparent)",
            }}
            aria-hidden
          />
          {STEPS.map((s, i) => {
            const Icon = s.icon
            return (
              <Reveal key={s.no} delay={i * 120}>
                <div className="lift group relative rounded-3xl border border-white/10 bg-card/70 p-7">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-5xl font-bold text-gradient-static opacity-90">
                      {s.no}
                    </span>
                    <span className="grid size-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-cyan transition-transform duration-300 group-hover:scale-110">
                      <Icon className="size-6" />
                    </span>
                  </div>
                  <h3 className="font-display mt-5 text-xl font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                  {i < STEPS.length - 1 && (
                    <ArrowRight className="mt-5 size-5 text-muted-foreground transition-transform duration-300 group-hover:translate-x-2 group-hover:text-cyan" />
                  )}
                </div>
              </Reveal>
            )
          })}
        </div>

        {/* animated stat band */}
        <Reveal className="mt-16">
          <div className="grad-border grid grid-cols-2 gap-px overflow-hidden rounded-3xl md:grid-cols-4">
            {STATS.map((st) => (
              <div
                key={st.label}
                className="bg-card/70 p-7 text-center transition-colors hover:bg-white/[0.04]"
              >
                <div className="font-display text-4xl font-bold tracking-tight text-gradient-static sm:text-5xl">
                  <CountUp to={st.value} suffix={st.suffix} decimals={st.decimals ?? 0} />
                </div>
                <p className="mt-2 text-xs uppercase tracking-wide text-muted-foreground">
                  {st.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
