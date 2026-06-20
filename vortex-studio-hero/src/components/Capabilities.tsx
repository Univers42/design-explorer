import { Box, Sparkles, Layers, Cpu } from "lucide-react"
import { CAPABILITIES } from "@/data"
import { Reveal } from "./Reveal"

const ICONS = { Box, Sparkles, Layers, Cpu } as const

export function Capabilities() {
  return (
    <section id="capabilities" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-14 max-w-2xl">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-gold">Capabilities</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-silver-bright sm:text-5xl">
              Design with real depth.
            </h2>
          </Reveal>
        </div>

        <div className="perspective-stage grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITIES.map((c, i) => {
            const Icon = ICONS[c.icon as keyof typeof ICONS]
            return (
              <Reveal key={c.title} delay={i * 0.08}>
                <article className="panel-glass preserve-3d group h-full rounded-2xl p-6 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:[transform:rotateX(6deg)]">
                  <span className="surface-extruded ring-emboss mb-5 flex size-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:[transform:translateZ(20px)_rotateY(16deg)]">
                    <Icon className="size-6 text-gold" strokeWidth={1.6} />
                  </span>
                  <h3 className="font-display text-xl text-silver-bright">{c.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-fog">{c.body}</p>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
