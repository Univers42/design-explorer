import { STEPS } from "@/data"
import FadeUp from "./FadeUp"

export default function Process() {
  return (
    <section
      id="process"
      className="relative overflow-hidden border-y border-border bg-surface-1 py-24 sm:py-32"
    >
      <div
        className="ambient ambient-violet"
        style={{ width: "45vw", height: "45vw", top: "-10%", right: "-12%" }}
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <FadeUp>
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-violet glow-violet">
            Process
          </p>
          <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-[1.05] tracking-tight text-cinema sm:text-5xl">
            Brief to broadcast in four moves.
          </h2>
        </FadeUp>

        <ol className="mt-14 grid gap-6 md:grid-cols-4">
          {STEPS.map((s, i) => (
            <FadeUp key={s.n} delay={i * 0.1}>
              <li className="oled-card top-sheen relative h-full p-6">
                <div className="flex items-center justify-between">
                  <span className="font-serif text-5xl text-gold-grad">{s.n}</span>
                  <span className="h-2 w-2 rounded-full bg-gold/70" />
                </div>
                <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {s.body}
                </p>
              </li>
            </FadeUp>
          ))}
        </ol>
      </div>
    </section>
  )
}
