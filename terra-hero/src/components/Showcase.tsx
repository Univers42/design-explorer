import { STEPS, STATS } from "@/data"
import { Reveal, SectionHead } from "./Reveal"

export function Showcase() {
  return (
    <section id="showcase" className="relative border-y border-green-dim bg-card/30 py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" aria-hidden />
      <div className="relative mx-auto max-w-6xl px-4">
        <SectionHead
          kicker="cat ./workflow.md"
          title="from init to production"
          sub="Three commands take a raw dataset to a globally-cached, embeddable map."
        />

        {/* terminal log of steps */}
        <Reveal>
          <div className="panel mx-auto max-w-3xl overflow-hidden">
            <div className="flex items-center gap-2 border-b border-green-dim px-4 py-2 text-xs text-green-dim">
              <span className="flex gap-1.5" aria-hidden>
                <span className="h-2.5 w-2.5 border border-red" />
                <span className="h-2.5 w-2.5 border border-amber" />
                <span className="h-2.5 w-2.5 border border-green" />
              </span>
              <span className="ml-2">terra@geo: ~/atlas</span>
            </div>
            <div className="space-y-6 p-6 font-mono text-sm">
              {STEPS.map((s) => (
                <div key={s.n}>
                  <p className="text-green">
                    <span className="text-green-dim">terra@geo:~$</span> {s.cmd}
                  </p>
                  <p className="mt-1 text-amber">
                    <span className="text-green-dim">→ [{s.n}] </span>
                    {s.title}
                  </p>
                  <p className="mt-1 pl-4 text-muted-foreground">{s.body}</p>
                </div>
              ))}
              <p className="text-green">
                <span className="text-green-dim">terra@geo:~$</span>{" "}
                <span className="inline-block h-4 w-[0.6ch] translate-y-0.5 bg-green animate-[blink_1s_step-end_infinite]" />
              </p>
            </div>
          </div>
        </Reveal>

        {/* stats */}
        <div className="mt-16 grid grid-cols-2 gap-px border border-green-dim bg-green-dim md:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.05}>
              <div className="bg-background p-6 text-center">
                <div className="text-2xl font-bold text-amber glow-amber md:text-3xl">
                  {s.value}
                </div>
                <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                  {s.label}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
