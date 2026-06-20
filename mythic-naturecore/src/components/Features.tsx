import { Reveal } from "@/components/Reveal"
import { FEATURES, BIOME_STATS } from "@/data"
import { cn } from "@/lib/utils"

const tints: Record<string, string> = {
  biolum: "from-biolum/30 to-biolum/0 text-biolum",
  chloro: "from-chloro/30 to-chloro/0 text-chloro",
  cell: "from-cell/30 to-cell/0 text-cell",
}

export function Features() {
  return (
    <section id="biome" className="relative py-28">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs uppercase tracking-[0.28em] text-chloro">
            The living system
          </span>
          <h2 className="mt-4 font-display text-[clamp(2rem,4.4vw,3.4rem)] leading-tight text-spore">
            Biology, not chemistry.
          </h2>
          <p className="mt-4 text-mist">
            Four principles drawn from how nature actually works — woven into
            every jar so your skin is met by something alive.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {FEATURES.map((f, i) => {
            const Icon = f.icon
            return (
              <Reveal
                key={f.title}
                delay={i * 90}
                className="group glass-cell relative overflow-hidden rounded-[2rem] p-8 transition-transform duration-500 hover:-translate-y-1"
              >
                {/* breathing accent blob */}
                <div
                  className={cn(
                    "pointer-events-none absolute -right-10 -top-10 h-40 w-40 animate-morph bg-gradient-to-br opacity-60 blur-2xl transition-opacity duration-500 group-hover:opacity-100",
                    tints[f.tint]
                  )}
                  aria-hidden
                />
                <div
                  className={cn(
                    "relative grid size-14 animate-breathe place-items-center rounded-2xl bg-gradient-to-br",
                    tints[f.tint]
                  )}
                >
                  <Icon className="size-7" strokeWidth={1.8} />
                </div>
                <h3 className="relative mt-6 font-display text-2xl text-spore">
                  {f.title}
                </h3>
                <p className="relative mt-3 leading-relaxed text-mist">
                  {f.body}
                </p>
              </Reveal>
            )
          })}
        </div>

        {/* biome stats strip */}
        <Reveal className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-[2rem] glass-cell md:grid-cols-4">
          {BIOME_STATS.map((s) => (
            <div
              key={s.label}
              className="bg-void/30 px-6 py-8 text-center transition-colors hover:bg-bark/40"
            >
              <div className="font-display text-4xl text-biolum-grad">
                {s.value}
              </div>
              <div className="mt-2 text-xs uppercase tracking-widest text-mist/80">
                {s.label}
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
