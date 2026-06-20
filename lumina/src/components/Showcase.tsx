import { SHOWCASE } from "@/data"
import { FadeUp } from "./FadeUp"
import { Check } from "lucide-react"

export function Showcase() {
  return (
    <section
      id="showcase"
      className="relative z-10 mx-auto w-full max-w-6xl scroll-mt-28 px-4 py-20 md:py-28"
    >
      <FadeUp className="mx-auto max-w-2xl text-center">
        <span className="glass glass-sheen inline-block rounded-full px-4 py-1.5 text-xs font-medium text-white/70">
          Showcase
        </span>
        <h2 className="mt-5 text-balance text-4xl font-medium tracking-tight text-white md:text-5xl">
          A workspace that feels{" "}
          <span className="gradient-text">like glass</span>
        </h2>
      </FadeUp>

      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        {SHOWCASE.map((s, i) => (
          <FadeUp key={s.title} delay={i * 0.1}>
            <article className="glass glass-sheen glass-hover h-full overflow-hidden rounded-[1.75rem] p-3">
              <div className="liquid-glass liquid-glass-xl rounded-[1.4rem] p-6 md:p-8">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[var(--color-aqua)]">
                  <s.icon className="size-4" />
                  {s.kicker}
                </div>
                <h3 className="mt-4 text-2xl font-medium text-white md:text-3xl">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  {s.desc}
                </p>

                {/* glass preview surface */}
                <div className="mt-6 grid gap-3">
                  {["Real-time stream", "Source-traced answers", "One-click share"].map(
                    (row) => (
                      <div
                        key={row}
                        className="glass flex items-center gap-3 rounded-2xl px-4 py-3 text-sm text-white/80"
                      >
                        <span className="grid size-6 place-items-center rounded-full glass-strong text-[var(--color-aqua)]">
                          <Check className="size-3.5" />
                        </span>
                        {row}
                      </div>
                    )
                  )}
                </div>
              </div>
            </article>
          </FadeUp>
        ))}
      </div>
    </section>
  )
}
