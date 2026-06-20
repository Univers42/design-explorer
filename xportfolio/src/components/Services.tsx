import { ArrowUpRight } from "lucide-react"
import { SERVICES } from "@/data"
import { Reveal } from "@/components/Reveal"

export function Services() {
  return (
    <section id="services" className="border-b border-line">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* section header */}
        <div className="grid grid-cols-1 gap-6 border-b border-line py-10 lg:grid-cols-12 lg:items-end">
          <div className="flex items-center gap-3 lg:col-span-3">
            <span className="swiss-index text-sm text-accent">[03]</span>
            <span className="swiss-label text-ink-mute">Services</span>
          </div>
          <h2 className="swiss-display text-[clamp(2.25rem,6vw,4.5rem)] text-ink lg:col-span-9">
            What we make
          </h2>
        </div>

        {/* service ledger — index rows divided by hairlines */}
        <div>
          {SERVICES.map((s, i) => (
            <Reveal key={s.no} delay={i * 0.04}>
              <a
                href="#contact"
                className="group grid grid-cols-1 gap-x-6 gap-y-4 border-b border-line py-9 transition-colors hover:bg-paper-2 lg:grid-cols-12 lg:items-baseline"
              >
                <span className="swiss-index text-sm text-ink-mute transition-colors group-hover:text-accent lg:col-span-1">
                  {s.no}
                </span>
                <h3 className="swiss-display text-3xl text-ink transition-colors group-hover:text-accent lg:col-span-4 lg:text-4xl">
                  {s.title}
                </h3>
                <p className="max-w-md text-sm leading-relaxed text-ink-soft lg:col-span-5">
                  {s.body}
                </p>
                <div className="flex items-center justify-between lg:col-span-2 lg:justify-end">
                  <div className="flex flex-wrap gap-1.5">
                    {s.tags.map((t) => (
                      <span
                        key={t}
                        className="border border-line-soft px-2 py-1 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-ink-mute"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <ArrowUpRight className="ml-4 size-6 shrink-0 text-ink transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent" />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
