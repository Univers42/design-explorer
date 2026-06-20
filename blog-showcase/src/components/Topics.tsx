import { FadeUp } from "@/components/FadeUp"
import { TOPICS } from "@/data"

export function Topics() {
  return (
    <section id="topics" className="px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <FadeUp>
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-pod bg-membrane/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-spore">
              Topics
            </span>
            <h2 className="mt-4 font-display text-4xl font-medium leading-[1.05] tracking-[-0.025em] text-sap md:text-5xl">
              Explore the <span className="bio-gradient-text">ecosystem</span>
            </h2>
            <p className="mt-4 text-base font-medium leading-relaxed text-fern">
              Every topic is a living colony of essays — pick a cell and let it
              grow on you.
            </p>
          </div>
        </FadeUp>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TOPICS.map((t, i) => (
            <FadeUp key={t.name} delay={0.04 * i}>
              <a
                href="#journal"
                className="cell-surface group relative flex items-center justify-between overflow-hidden rounded-cell p-6 transition-all duration-500 hover:-translate-y-1 hover:glow-edge"
              >
                <span
                  aria-hidden
                  className="morph absolute -right-6 -top-6 size-24 opacity-30 blur-xl transition-opacity duration-500 group-hover:opacity-60"
                  style={{ background: t.color }}
                />
                <div className="relative">
                  <p className="font-display text-2xl font-semibold text-sap">
                    {t.name}
                  </p>
                  <p className="mt-1 text-sm text-lichen">
                    {t.count} essays · growing
                  </p>
                </div>
                <span
                  className="relative grid size-12 place-items-center rounded-full text-sm font-bold text-white transition-transform duration-500 group-hover:scale-110"
                  style={{
                    backgroundColor: t.color,
                    boxShadow: `0 0 24px -6px ${t.color}`,
                  }}
                >
                  {t.count}
                </span>
              </a>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
