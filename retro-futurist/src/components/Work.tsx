import { ArrowUpRight } from "lucide-react"
import { FadeUp } from "@/components/FadeUp"
import { works } from "@/data"

export function Work() {
  return (
    <section id="work" className="scroll-mt-24 px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <FadeUp className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-sm uppercase tracking-[0.2em] neon-cyan">
              // selected work
            </p>
            <h2 className="mt-4 font-display text-4xl font-medium tracking-tight md:text-5xl">
              Signals we&rsquo;ve sent
            </h2>
          </div>
          <a
            href="#contact"
            className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-sm uppercase tracking-wider text-foreground/70 transition-colors hover:text-cyan"
          >
            Brief us
            <ArrowUpRight className="size-4" />
          </a>
        </FadeUp>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {works.map((w, i) => (
            <FadeUp key={w.title} delay={(i % 3) * 0.08}>
              <a
                href="#contact"
                className="group block cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-card transition-colors hover:border-magenta/40"
              >
                <div
                  className="relative aspect-[4/3] overflow-hidden"
                  style={{
                    background: `linear-gradient(135deg, ${w.gradient[0]}, ${w.gradient[1]})`,
                  }}
                >
                  <div className="rf-scanlines absolute inset-0 opacity-30" />
                  <div className="absolute inset-0 bg-[#05010f]/25 transition-opacity duration-500 group-hover:bg-[#05010f]/5" />
                  <span className="absolute right-3 top-3 rounded-full border border-white/30 bg-black/30 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-white backdrop-blur-sm">
                    {w.tag}
                  </span>
                  <div className="absolute bottom-0 left-0 right-0 flex translate-y-2 items-center justify-between p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="font-mono text-xs uppercase tracking-wider text-white">
                      View case
                    </span>
                    <ArrowUpRight className="size-4 text-white" />
                  </div>
                </div>
                <div className="flex items-center justify-between p-5">
                  <div>
                    <h3 className="font-display text-lg font-medium">
                      {w.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs uppercase tracking-wider text-foreground/45">
                      {w.client}
                    </p>
                  </div>
                  <ArrowUpRight className="size-5 text-foreground/30 transition-colors group-hover:text-magenta" />
                </div>
              </a>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
