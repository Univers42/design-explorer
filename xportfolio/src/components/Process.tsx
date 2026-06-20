import { PROCESS } from "@/data"
import { Reveal } from "@/components/Reveal"

export function Process() {
  return (
    <section id="process" className="border-b border-line">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-6 border-b border-line py-10 lg:grid-cols-12 lg:items-end">
          <div className="flex items-center gap-3 lg:col-span-3">
            <span className="swiss-index text-sm text-accent">[05]</span>
            <span className="swiss-label text-ink-mute">Process</span>
          </div>
          <h2 className="swiss-display text-[clamp(2.25rem,6vw,4.5rem)] text-ink lg:col-span-9">
            Four steps, no fog
          </h2>
        </div>

        {/* 4-col module on desktop, stacked on mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((p, i) => (
            <Reveal key={p.no} delay={i * 0.05}>
              <div className="h-full border-b border-line p-7 sm:[&:nth-child(2n)]:border-l lg:border-b-0 lg:[&:not(:first-child)]:border-l">
                <span className="swiss-display block text-6xl text-line-soft">
                  {p.no}
                </span>
                <h3 className="swiss-display mt-6 text-2xl text-ink">
                  {p.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                  {p.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
