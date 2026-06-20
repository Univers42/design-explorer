import { METHOD } from "@/data"
import { Reveal } from "./Reveal"

export function Method() {
  return (
    <section id="method" className="inverted border-y-4 border-black">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <Reveal>
          <span className="label text-white/50">[ 02 — The method ]</span>
          <h2 className="mt-6 max-w-3xl font-display text-5xl font-black leading-[0.9] tracking-tight md:text-7xl">
            Three moves.
            <br />
            <em className="font-normal italic">That is the whole game.</em>
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-px border border-white bg-white md:grid-cols-3">
          {METHOD.map((m, i) => (
            <Reveal key={m.step} delay={i * 0.1}>
              <div className="flex h-full flex-col bg-black p-8 md:p-12">
                <span className="font-display text-7xl font-black leading-none md:text-8xl">
                  {m.step}
                </span>
                <h3 className="mt-8 font-display text-3xl font-bold tracking-tight">
                  {m.title}
                </h3>
                <p className="mt-4 font-body text-base leading-relaxed text-white/70">
                  {m.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
