import { FadeUp } from "@/components/FadeUp"
import { FEATURES } from "@/data"

export function Features() {
  return (
    <section id="ecosystem" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-[88rem]">
        <FadeUp className="max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-iris-violet">
            Why Halo
          </p>
          <h2
            className="font-display text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl"
            style={{ letterSpacing: "-0.03em" }}
          >
            Everything a dollar should have done all along.
          </h2>
        </FadeUp>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <FadeUp key={f.title} delay={(i % 3) * 0.08}>
              <article className="glass group relative h-full overflow-hidden rounded-3xl p-8 transition-transform duration-500 hover:-translate-y-1.5">
                {/* iridescent hover wash */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(20rem 16rem at 80% -10%, rgba(124,92,255,0.18), transparent 70%)",
                  }}
                />
                <span className="glass-strong relative flex h-14 w-14 items-center justify-center rounded-2xl">
                  <f.icon className="h-7 w-7 text-iris-violet" />
                </span>
                <h3 className="relative mt-6 font-display text-xl font-semibold text-foreground">
                  {f.title}
                </h3>
                <p className="relative mt-3 text-sm leading-relaxed text-muted-foreground">
                  {f.body}
                </p>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
