import { FEATURES } from "@/data"
import { Reveal, SectionHead } from "./Reveal"

export function Features() {
  return (
    <section id="features" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHead
          kicker="terra --help"
          title="one terminal. every map op."
          sub="Every capability is a command — composable, scriptable, and instant."
        />

        <div className="grid gap-px border border-green-dim bg-green-dim sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => {
            const Icon = f.icon
            return (
              <Reveal key={f.title} delay={i * 0.05}>
                <article className="group h-full bg-background p-6 transition-colors hover:bg-card">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center border border-green-dim text-green transition-colors group-hover:border-green group-hover:bg-green/10">
                      <Icon className="size-5" />
                    </span>
                    <span className="text-green-dim transition-colors group-hover:text-amber">
                      [{String(i + 1).padStart(2, "0")}]
                    </span>
                  </div>
                  <p className="mb-2 text-xs text-amber/80">
                    <span className="text-green-dim">$ </span>
                    {f.cmd}
                  </p>
                  <h3 className="mb-2 text-lg font-bold text-green">{f.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {f.body}
                  </p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
