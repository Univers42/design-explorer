import { CAPABILITIES } from "@/data"

export default function Capabilities() {
  return (
    <section id="capabilities" className="border-b border-ink">
      <div className="swiss-container py-16 md:py-24">
        <div className="swiss-grid items-end mb-12">
          <div className="col-span-12 md:col-span-8">
            <div className="mono-label text-signal mb-4">03 / Capabilities</div>
            <h2 className="text-4xl md:text-6xl font-extrabold">
              Six binds. One pointer.
            </h2>
          </div>
          <div className="col-span-12 md:col-span-4 md:text-right">
            <p className="text-ink-2 leading-relaxed">
              Every effect reads from the same cursor source and shares one
              animation loop. Compose freely; the cost stays flat.
            </p>
          </div>
        </div>

        {/* hairline-separated module grid */}
        <div className="grid grid-cols-1 gap-px border border-ink bg-ink md:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((c) => {
            const Icon = c.icon
            return (
              <article
                key={c.no}
                className="group relative bg-paper p-8 transition-colors hover:bg-paper-2"
              >
                <div className="flex items-start justify-between">
                  <Icon className="size-7 text-ink transition-colors group-hover:text-signal" />
                  <span className="font-mono text-sm font-bold text-ink-2">
                    {c.no}
                  </span>
                </div>
                <h3 className="mt-8 text-2xl font-bold tracking-tight">
                  {c.title}
                </h3>
                <p className="mt-3 text-ink-2 leading-relaxed">{c.body}</p>
                <span className="absolute bottom-0 left-0 h-1 w-0 bg-signal transition-all duration-300 group-hover:w-full" />
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
