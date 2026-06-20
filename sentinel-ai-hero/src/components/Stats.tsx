import { STATS } from "@/data"

export function Stats() {
  return (
    <section className="border-y border-border bg-card">
      <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-border md:grid-cols-4">
        {STATS.map((s) => (
          <div
            key={s.label}
            className="group px-6 py-8 text-center transition-colors hover:bg-secondary/40"
          >
            <div className="rgb-split text-3xl font-bold text-foreground md:text-4xl">
              {s.value}
            </div>
            <div className="mt-2 font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
