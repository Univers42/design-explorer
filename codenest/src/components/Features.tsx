import { FEATURES } from "@/data"
import { FadeUp } from "@/components/FadeUp"

export function Features() {
  return (
    <section className="px-3 py-20 sm:px-5 lg:py-28">
      <div className="mx-auto max-w-6xl">
        <FadeUp>
          <span className="nb-tag nb-rot-1">// Why CodeNest</span>
          <h2 className="mt-5 max-w-2xl font-display text-4xl font-black uppercase tracking-tight sm:text-5xl">
            Built to make you{" "}
            <span className="bg-cyan px-2 [box-decoration-break:clone] [-webkit-box-decoration-break:clone]">
              employable
            </span>
            , not just busy.
          </h2>
        </FadeUp>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <FadeUp key={f.title} delay={i * 0.06}>
              <article className="nb-card nb-press h-full bg-paper p-6">
                <div
                  className={`grid size-14 place-items-center border-[3px] border-ink ${f.color} shadow-[4px_4px_0_0_var(--color-ink)]`}
                >
                  <f.icon className="size-7" strokeWidth={2.4} />
                </div>
                <h3 className="mt-5 font-display text-xl font-black uppercase tracking-tight">
                  {f.title}
                </h3>
                <p className="mt-2 font-grotesk text-sm leading-relaxed text-ink/75">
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
