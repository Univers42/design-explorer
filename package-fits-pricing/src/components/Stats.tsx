import { stats } from "@/data"
import { Reveal } from "@/components/Reveal"

export function Stats() {
  return (
    <section className="py-16">
      <div className="shell grid grid-cols-2 gap-px overflow-hidden rounded-3xl border-2 border-foreground/10 bg-foreground/10 lg:grid-cols-4">
        {stats.map((s, i) => {
          const Icon = s.icon
          return (
            <Reveal key={s.label} delay={i * 0.08} className="h-full">
              <div className="flex h-full flex-col items-center justify-center gap-2 bg-card px-4 py-9 text-center">
                <span className="grid size-10 place-items-center rounded-xl bg-[var(--accent)]/20 text-[var(--accent-foreground)]">
                  <Icon className="size-5" />
                </span>
                <span className="font-price text-4xl text-foreground">{s.value}</span>
                <span className="text-sm font-medium text-muted-foreground">{s.label}</span>
              </div>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
