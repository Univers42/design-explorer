import Reveal from "./Reveal"

const timeline = [
  { year: "2049", title: "The Horizon", body: "We name the world we are building toward and reverse-engineer the path to it." },
  { year: "2031", title: "First Light", body: "VEX is forged — a studio + fund hybrid for founders who refuse the present tense." },
  { year: "NOW", title: "The Build", body: "61 ventures in orbit. Capital, compute, and conviction deployed at frontier speed." },
]

export default function Story() {
  return (
    <section id="story" className="relative overflow-hidden px-5 py-24 sm:px-6">
      <div className="pointer-events-none absolute inset-0 starfield opacity-30" />
      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <p className="font-mono-rf text-[11px] uppercase tracking-[0.34em] text-pink">
            // 01 — Story
          </p>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-black uppercase leading-tight text-white sm:text-4xl lg:text-5xl">
            A studio built in the <span className="neon-cyan">future tense</span>.
          </h2>
          <p className="mt-5 max-w-xl font-mono-rf text-sm text-muted-foreground sm:text-base">
            VEX runs on a single bet: the people who can see tomorrow most
            clearly should have the most leverage to build it. We give them
            capital, compute, and cover — then get out of the way.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {timeline.map((t, i) => (
            <Reveal key={t.year} delay={i * 120}>
              <div className="group relative h-full rounded-md rf-panel p-6 transition-all duration-300 hover:glow-cyan">
                <div className="font-display text-4xl font-black neon-purple">
                  {t.year}
                </div>
                <div className="mt-4 scanline-divider w-full" />
                <h3 className="mt-4 font-display text-lg font-bold uppercase tracking-wide text-cyan">
                  {t.title}
                </h3>
                <p className="mt-2 font-mono-rf text-sm text-muted-foreground">
                  {t.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
