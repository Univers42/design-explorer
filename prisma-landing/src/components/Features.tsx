import { Reveal } from "./Reveal"
import { FEATURES } from "@/data"
import { ArrowUpRight } from "lucide-react"

export function Features() {
  return (
    <section id="collective" className="relative overflow-hidden border-b-4 border-ink bg-chaos-lime py-20">
      <div className="pointer-events-none absolute inset-0 dot-grid opacity-40" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Reveal rotate={-1}>
            <h2 className="font-anton text-5xl uppercase leading-[0.85] tracking-tight text-ink sm:text-7xl">
              THE
              <br />
              <span className="text-stroke">COLLECTIVE</span>
              <br />
              ROOMS
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="max-w-sm">
            <p className="rotate-[1deg] border-[3px] border-ink bg-chaos-cream p-4 font-grotesk font-medium text-ink shadow-brut">
              Four rooms. Zero locked doors. Wander into whichever one is making
              the most noise today.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {FEATURES.map((f, i) => (
            <Reveal key={f.n} delay={0.07 * i} rotate={f.tilt}>
              <article
                className="group relative h-full border-4 border-ink p-6 shadow-brut-lg transition-transform hover:-translate-y-1"
                style={{ background: f.color }}
              >
                <div className="flex items-start justify-between">
                  <span className="font-bungee text-4xl text-ink">{f.n}</span>
                  <span className="rotate-[3deg] border-2 border-ink bg-ink px-2 py-1 font-mono text-[10px] font-bold uppercase text-chaos-cream">
                    {f.tag}
                  </span>
                </div>
                <h3 className="mt-4 font-anton text-3xl uppercase tracking-tight text-ink sm:text-4xl">
                  {f.title}
                </h3>
                <p className="mt-2 font-grotesk font-medium leading-snug text-ink/90">
                  {f.body}
                </p>
                <span className="mt-5 inline-flex cursor-pointer items-center gap-1 border-b-2 border-ink font-archivo text-xs uppercase tracking-wide text-ink transition-transform group-hover:gap-2">
                  Enter the room
                  <ArrowUpRight className="h-4 w-4" strokeWidth={3} />
                </span>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
