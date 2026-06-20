import { Reveal } from "@/components/Reveal"
import { STATS } from "@/data"

export function Stats() {
  return (
    <section id="proof" className="scroll-mt-28 py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="bg-card p-7 text-center">
                <div className="display text-4xl font-extrabold text-primary sm:text-5xl">
                  {s.value}
                </div>
                <div className="mt-2 font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
