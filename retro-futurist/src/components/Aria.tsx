import { Cpu, Sparkles, GitBranch, Gauge } from "lucide-react"
import { FadeUp } from "@/components/FadeUp"

const traits = [
  {
    icon: Sparkles,
    title: "Drafts in your voice",
    desc: "Copy, scripts and shot lists generated against your tone — a head start the humans then sharpen.",
  },
  {
    icon: GitBranch,
    title: "Learns your taste",
    desc: "Every approval and edit feeds back, so the next pass lands closer to right the first time.",
  },
  {
    icon: Gauge,
    title: "Paces the edit",
    desc: "Cut timing, rhythm and tension tuned to the platform — built for attention, not just watch time.",
  },
]

export function Aria() {
  return (
    <section
      id="aria"
      className="relative scroll-mt-24 overflow-hidden px-5 py-24 sm:px-8"
    >
      <div className="rf-aurora rf-aurora-3 absolute opacity-30" />
      <div className="relative mx-auto max-w-6xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <FadeUp>
            <p className="font-mono text-sm uppercase tracking-[0.2em] neon-cyan">
              // the agent
            </p>
            <h2 className="mt-4 font-display text-4xl font-medium tracking-tight md:text-5xl">
              Meet <span className="neon-magenta">A.R.I.A</span>
            </h2>
            <p className="mt-5 max-w-md text-foreground/65">
              Adaptive Response Interface Agent — the intelligence threaded
              through every Mainframe project. It handles the busywork at machine
              speed so our humans spend their hours where taste actually lives.
            </p>

            <div className="mt-8 space-y-4">
              {traits.map((t) => (
                <div key={t.title} className="flex gap-4">
                  <div className="grid size-10 shrink-0 place-items-center rounded-lg border border-magenta/30 bg-magenta/10 text-magenta">
                    <t.icon className="size-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-medium">
                      {t.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-foreground/55">
                      {t.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </FadeUp>

          {/* Terminal panel */}
          <FadeUp delay={0.12}>
            <div className="overflow-hidden rounded-xl border border-white/10 bg-card glow-cyan">
              <div className="flex items-center gap-2 border-b border-white/10 bg-secondary px-4 py-3">
                <span className="size-3 rounded-full bg-magenta/80" />
                <span className="size-3 rounded-full bg-amber/80" />
                <span className="size-3 rounded-full bg-cyan/80" />
                <span className="ml-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-foreground/50">
                  <Cpu className="size-3.5" />
                  aria // session
                </span>
              </div>
              <div className="space-y-3 p-6 font-mono text-sm leading-relaxed">
                <p className="text-foreground/45">
                  <span className="text-cyan">›</span> brief --client "Hypergrid"
                  --type film
                </p>
                <p className="text-foreground/80">
                  Parsing brand system… 12 references matched.
                </p>
                <p className="text-foreground/80">
                  Drafting 3 narrative directions + shotlist.
                </p>
                <p className="text-foreground/45">
                  <span className="text-cyan">›</span> generate --look neon-noir
                </p>
                <p className="text-magenta">
                  ✳︎ 6 cinematic shots rendered · ready for the timeline
                </p>
                <p className="text-foreground/45">
                  <span className="text-cyan">›</span> handoff --to human
                  <span className="ml-0.5 inline-block animate-blink">▌</span>
                </p>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
