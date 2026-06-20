import { ArrowUpRight } from "lucide-react"
import { WORK } from "@/data"
import { Reveal } from "@/components/Reveal"

export function Work() {
  return (
    <section id="work" className="border-b border-line bg-paper-2">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12 lg:items-end">
          <div className="flex items-center gap-3 lg:col-span-6">
            <span className="swiss-index text-sm text-accent">[04]</span>
            <span className="swiss-label text-ink-mute">Selected Work</span>
          </div>
          <p className="text-sm text-ink-mute lg:col-span-6 lg:text-right">
            A few identities from the archive — 50+ launched and counting.
          </p>
        </div>

        {/* 2-up project grid with hairline gutters */}
        <div className="grid grid-cols-1 gap-px border border-line bg-line md:grid-cols-2">
          {WORK.map((w, i) => (
            <Reveal key={w.no} delay={(i % 2) * 0.06}>
              <a
                href="#contact"
                className="group flex h-full flex-col bg-paper p-6 transition-colors hover:bg-paper sm:p-8"
              >
                {/* poster panel — flat swatch, index, motion arrow */}
                <div
                  className="relative mb-6 flex aspect-[16/10] w-full items-end overflow-hidden border border-line p-5"
                  style={{ backgroundColor: w.swatch }}
                >
                  <div className="ruled absolute inset-0 opacity-15" aria-hidden />
                  <span
                    className="swiss-display absolute right-4 top-2 text-[5rem] leading-none opacity-20"
                    style={{ color: w.swatch === "#0a0a0a" ? "#fff" : "#0a0a0a" }}
                    aria-hidden
                  >
                    {w.no}
                  </span>
                  <span
                    className="swiss-display relative z-10 text-3xl"
                    style={{ color: w.swatch === "#0a0a0a" ? "#f5f3ee" : "#0a0a0a" }}
                  >
                    {w.client}
                  </span>
                </div>

                <div className="mb-3 flex items-center justify-between">
                  <span className="swiss-label text-ink-mute">{w.sector}</span>
                  <span className="swiss-index text-xs text-ink-mute">{w.year}</span>
                </div>

                <h3 className="flex items-start justify-between gap-4 text-xl font-medium leading-snug text-ink transition-colors group-hover:text-accent">
                  {w.title}
                  <ArrowUpRight className="mt-0.5 size-5 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </h3>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
