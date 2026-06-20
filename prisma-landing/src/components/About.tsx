import { Reveal } from "./Reveal"
import { STATS } from "@/data"
import { Asterisk } from "lucide-react"

export function About() {
  return (
    <section id="about" className="relative overflow-hidden border-b-4 border-ink bg-chaos-pink py-20">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-30" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal rotate={-1}>
          <span className="inline-block rotate-[-2deg] border-[3px] border-ink bg-chaos-cream px-3 py-1 font-mono text-xs font-bold uppercase shadow-[4px_4px_0_0_#0a0a0a]">
            * OUR STORY (kind of)
          </span>
        </Reveal>

        <Reveal delay={0.05} className="mt-6">
          <h2 className="font-anton text-5xl uppercase leading-[0.9] tracking-tight text-chaos-cream sm:text-7xl lg:text-8xl">
            WE ARE A{" "}
            <span className="text-stroke-cream">PRISM</span> —<br />
            ONE LIGHT,{" "}
            <span className="bg-chaos-lime px-2 text-ink">A MILLION</span>{" "}
            COLOURS.
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <Reveal delay={0.1} rotate={1}>
            <div className="border-4 border-ink bg-ink p-6 text-chaos-cream shadow-brut-lg">
              <p className="font-grotesk text-lg leading-relaxed">
                Prisma started as a group chat that got{" "}
                <span className="bg-chaos-yellow px-1 text-ink">completely out of hand</span>.
                No HQ, no hierarchy, no dress code — just makers from 47 cities
                refusing to be one thing. We split a single beam of obsession into
                whatever it needs to become.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.18} rotate={-1.5}>
            <div className="border-4 border-ink bg-chaos-cyan p-6 text-ink shadow-brut-lg">
              <p className="font-grotesk text-lg font-medium leading-relaxed">
                If it's loud, honest and a little bit broken, it belongs here.
                We're allergic to gatekeepers and addicted to the unfinished. Come
                make something your art teacher would{" "}
                <span className="bg-chaos-pink px-1 text-chaos-cream">absolutely hate</span>.
              </p>
            </div>
          </Reveal>
        </div>

        {/* stats — sticker tiles */}
        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={0.06 * i} rotate={i % 2 ? 2 : -2}>
              <div
                className="border-4 border-ink p-5 text-center shadow-brut"
                style={{
                  background: ["var(--color-chaos-yellow)", "var(--color-chaos-lime)", "var(--color-chaos-orange)", "var(--color-chaos-cream)"][i],
                }}
              >
                <div className="flex items-center justify-center gap-1 font-anton text-4xl text-ink sm:text-5xl">
                  {s.n}
                  <Asterisk className="h-5 w-5 text-chaos-pink" strokeWidth={3} />
                </div>
                <div className="mt-1 font-mono text-[10px] font-bold uppercase tracking-wide text-ink">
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
