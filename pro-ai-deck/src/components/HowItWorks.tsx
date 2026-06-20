import { steps } from "@/data"
import { Reveal } from "@/components/Reveal"
import { Waveform } from "@/components/Waveform"

export function HowItWorks() {
  return (
    <section id="how" className="relative px-4 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-sm uppercase tracking-widest text-voice">
            The flow
          </p>
          <h2 className="font-display mt-3 text-4xl font-bold tracking-tightest md:text-5xl">
            From spoken idea to finished deck
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A calm, four-beat loop. Press, watch, refine, present — all by voice.
          </p>
        </Reveal>

        <ol className="mt-14 grid gap-5 md:grid-cols-2">
          {steps.map((s, i) => (
            <Reveal key={s.no} delay={i * 0.07}>
              <li className="ambient-card flex h-full flex-col rounded-3xl p-6 md:p-7">
                <div className="flex items-center gap-3">
                  <span className="font-display grid size-12 place-items-center rounded-full bg-primary text-lg font-bold text-white">
                    {s.no}
                  </span>
                  <h3 className="font-display text-2xl font-semibold tracking-tight">
                    {s.title}
                  </h3>
                </div>
                <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
                  {s.desc}
                </p>
                <div className="mt-5 flex items-center gap-3 rounded-2xl bg-secondary/70 px-4 py-3">
                  <Waveform
                    active
                    tone={i % 2 === 0 ? "listening" : "voice"}
                    height={26}
                    bars={10}
                    className="shrink-0"
                  />
                  <p className="font-mono text-[13px] leading-snug text-secondary-foreground">
                    {s.cue}
                  </p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
