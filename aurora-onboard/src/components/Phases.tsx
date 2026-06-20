import { FadeUp } from "./FadeUp"
import { Sparkles } from "./Sparkles"
import { PHASES } from "@/data"

export function Phases() {
  return (
    <section id="phases" className="relative overflow-hidden py-24">
      {/* retro perspective grid floor */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-72">
        <div className="grid-floor h-full w-full" />
      </div>
      <Sparkles />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <FadeUp className="mx-auto mb-16 max-w-2xl text-center">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-y2k-pink glow-pink">
            // 3-phase boot
          </span>
          <h2 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            <span className="text-iris">Sign-up</span>{" "}
            <span className="text-chrome">to live</span>
          </h2>
          <p className="mt-4 text-y2k-lilac/80">
            Three glossy phases. No wizard hell. Just hit go.
          </p>
        </FadeUp>

        <div className="grid gap-6 md:grid-cols-3">
          {PHASES.map((p, i) => (
            <FadeUp key={p.n} delay={i * 0.1}>
              <div className="card-holo relative h-full rounded-2xl p-7">
                <span className="font-display text-6xl font-black leading-none text-transparent [-webkit-text-stroke:1px_rgba(0,240,255,0.7)]">
                  {p.n}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold tracking-wide text-white">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-y2k-lilac/75">{p.body}</p>
                {i < PHASES.length - 1 && (
                  <span className="absolute -right-3 top-1/2 hidden -translate-y-1/2 font-display text-2xl text-y2k-cyan glow-cyan md:block">
                    →
                  </span>
                )}
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
