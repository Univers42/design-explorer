import { SERVICES } from "@/data"
import { FadeUp } from "@/components/FadeUp"

export function Services() {
  return (
    <section id="services" className="bg-paper py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <FadeUp>
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="label-mono inline-block border-brutal bg-blue px-2 py-1 text-paper">
                ( WHAT I DO )
              </span>
              <h2 className="mt-4 font-sans text-5xl font-bold uppercase leading-[0.9] tracking-tighter md:text-7xl">
                Services,
                <br />
                <span className="text-outline">no filler.</span>
              </h2>
            </div>
            <p className="max-w-sm font-mono text-sm leading-relaxed text-ink/70">
              Six ways to work together. Every engagement ends in something built
              and shipped — not a deck that dies in a drawer.
            </p>
          </div>
        </FadeUp>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => {
            const Icon = s.icon
            return (
              <FadeUp key={s.no} delay={(i % 3) * 0.06}>
                <article className="group flex h-full flex-col gap-4 border-brutal bg-paper p-6 shadow-brutal hover:bg-yellow">
                  <div className="flex items-start justify-between">
                    <span className="flex size-12 items-center justify-center border-brutal bg-ink text-paper group-hover:bg-red">
                      <Icon className="size-6" />
                    </span>
                    <span className="font-mono text-2xl font-bold text-ink/30 group-hover:text-ink">
                      {s.no}
                    </span>
                  </div>
                  <h3 className="font-sans text-2xl font-bold uppercase tracking-tight">
                    {s.title}
                  </h3>
                  <p className="font-mono text-sm leading-relaxed text-ink/75 group-hover:text-ink">
                    {s.body}
                  </p>
                  <span className="label-mono mt-auto inline-block w-fit border-brutal-2 px-2 py-1">
                    {s.tag}
                  </span>
                </article>
              </FadeUp>
            )
          })}
        </div>
      </div>
    </section>
  )
}
