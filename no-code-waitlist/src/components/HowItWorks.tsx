import { steps } from "@/data"
import { Reveal } from "./Reveal"

export function HowItWorks() {
  return (
    <section id="how" className="relative mx-auto max-w-6xl px-4 py-24">
      <Reveal className="mx-auto mb-14 max-w-2xl text-center">
        <span className="y2k-pill mb-5">✦ Three steps</span>
        <h2
          className="text-balance text-4xl font-black tracking-tight sm:text-5xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          <span className="holo-text">From idea</span>{" "}
          <span className="chrome-text">to live</span>
        </h2>
      </Reveal>

      <div className="relative grid gap-6 md:grid-cols-3">
        {/* connecting beam */}
        <div className="pointer-events-none absolute left-0 right-0 top-12 hidden h-px bg-gradient-to-r from-[#ff2e9a] via-[#00ffff] to-[#9400d3] md:block" />
        {steps.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.1}>
            <div className="chrome-panel relative h-full rounded-3xl p-7 text-center">
              <span
                className="mx-auto mb-5 grid h-14 w-14 place-items-center rounded-full bg-gradient-to-b from-white via-[#d4ffff] to-[#00b3ff] text-xl font-black text-[#003a4a] shadow-[inset_0_2px_3px_rgba(255,255,255,0.9),0_0_24px_rgba(0,179,255,0.45)]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {s.n}
              </span>
              <h3
                className="mb-2 text-xl font-bold text-white"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {s.title}
              </h3>
              <p className="text-sm leading-relaxed text-white/70">{s.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
