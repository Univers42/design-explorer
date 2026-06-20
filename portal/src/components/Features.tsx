import { features } from "@/data"

export default function Features() {
  return (
    <section id="platform" className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 md:px-10 md:py-32">
      <div className="max-w-2xl">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-acid">
          # platform
        </span>
        <h2 className="mt-4 font-mono text-[clamp(2rem,5vw,3.4rem)] font-extrabold tracking-tighter">
          Everything an engineer touches, in one cursor-reach.
        </h2>
        <p className="mt-4 text-muted">
          Hover any module — the cursor morphs to tell you it's interactive.
          That's the whole philosophy: the pointer is the primary tool.
        </p>
      </div>

      <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => {
          const Icon = f.icon
          return (
            <article
              key={f.title}
              data-cursor="hover"
              className="scan group relative bg-surface p-7 transition-colors hover:bg-surface-2"
            >
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-xl border border-line-bright bg-bg text-acid transition-all duration-300 group-hover:border-acid group-hover:shadow-[0_0_24px_rgba(173,255,47,0.35)]">
                  <Icon className="size-5" />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-widest text-faint">
                  {f.kicker}
                </span>
              </div>
              <h3 className="mt-6 font-mono text-xl font-bold tracking-tight">
                {f.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {f.body}
              </p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
