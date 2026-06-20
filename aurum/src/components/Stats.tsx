import { stats } from "@/data"
import { Reveal } from "@/components/Reveal"

export function Stats() {
  return (
    <section className="border-y border-border/70 bg-secondary/20">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-px overflow-hidden px-5 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 80}
            className="px-2 py-8 text-center sm:py-10"
          >
            <p className="tnum font-mono text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {s.value}
            </p>
            <p className="mt-2 text-sm font-medium text-foreground/90">
              {s.label}
            </p>
            {s.sub && (
              <p className="mt-0.5 text-xs text-muted-foreground">{s.sub}</p>
            )}
          </Reveal>
        ))}
      </div>
    </section>
  )
}
