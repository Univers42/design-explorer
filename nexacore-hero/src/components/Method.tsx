import { METHOD } from "@/data"
import { FadeUp } from "./FadeUp"

export function Method() {
  return (
    <section id="method" className="relative px-4 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <FadeUp className="mx-auto max-w-2xl text-center">
          <span className="grad-brass sk-gloss sk-raised inline-block rounded-full px-4 py-1 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-[#2a1d09]">
            Our Method
          </span>
          <h2 className="mt-5 font-display text-3xl font-bold leading-tight text-foreground sk-engrave sm:text-5xl">
            Three levers, one operations loop
          </h2>
        </FadeUp>

        {/* Console panel holding three engraved switch plates */}
        <FadeUp delay={0.05} className="mt-14">
          <div className="tex-leather tex-noise sk-raised relative rounded-[1.8rem] border border-black/30 p-3 sm:p-4">
            <div className="grid gap-3 md:grid-cols-3">
              {METHOD.map((m) => (
                <div
                  key={m.step}
                  className="grad-steel sk-raised sk-gloss tex-noise rounded-2xl border border-black/15 p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-4xl font-bold text-foreground/25 sk-engrave">
                      {m.step}
                    </span>
                    <span className="sk-led size-2.5 rounded-full text-led bg-led animate-led-pulse" />
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold text-foreground sk-engrave">
                    {m.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4a463d]">{m.body}</p>
                </div>
              ))}
            </div>
            {/* engraved nameplate */}
            <p className="mt-4 text-center font-mono text-[0.62rem] uppercase tracking-[0.3em] text-[#bcd0bf]/70 sk-emboss-dark">
              Operations Control Plane · Provision / Observe / Scale
            </p>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
