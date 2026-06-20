import { FadeUp } from "./FadeUp"
import { ArrowUpRight } from "lucide-react"

const cards = [
  {
    tag: "SaaS",
    title: "Helix Analytics",
    desc: "A data platform landing page generated and shipped in 11 seconds.",
    grad: "from-chan-r/30 via-magenta/20 to-chan-b/30",
  },
  {
    tag: "Portfolio",
    title: "Nova Studio",
    desc: "Editorial creative portfolio with full motion, exported to React.",
    grad: "from-chan-b/30 via-cyan/20 to-chan-g/30",
  },
  {
    tag: "E-commerce",
    title: "Prisma Store",
    desc: "Conversion-tuned storefront with SEO and structured data baked in.",
    grad: "from-chan-g/30 via-cyan/20 to-chan-r/30",
  },
]

export function Showcase() {
  return (
    <section id="showcase" className="relative bg-black py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <FadeUp className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] uppercase tracking-[0.35em] text-chan-b">
              // generated in the wild
            </span>
            <h2 className="mt-4 font-display text-4xl leading-tight text-white sm:text-6xl">
              Sites that look <span className="rgb-split">hand-built</span>
            </h2>
          </div>
          <a
            href="#contact"
            className="glitch-hover inline-flex shrink-0 cursor-pointer items-center gap-1 font-mono text-sm uppercase tracking-widest text-cyan"
          >
            View all <ArrowUpRight className="size-4" />
          </a>
        </FadeUp>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {cards.map((c, i) => (
            <FadeUp key={c.title} delay={i * 0.08}>
              <a
                href="#contact"
                className="rgb-box-hover group block cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-ink-2"
              >
                <div
                  className={`relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br ${c.grad}`}
                >
                  <div className="dt-grid absolute inset-0 opacity-40" />
                  <div className="absolute inset-0 bg-black/30 transition-opacity duration-300 group-hover:opacity-0" />
                  <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/50 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-white/80 backdrop-blur">
                    {c.tag}
                  </span>
                  {/* aberrated frame edges */}
                  <span className="pointer-events-none absolute inset-x-6 bottom-6 h-px bg-gradient-to-r from-chan-r via-white to-chan-b opacity-70" />
                </div>
                <div className="p-6">
                  <h3 className="glitch-hover text-lg font-semibold text-white">
                    {c.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">
                    {c.desc}
                  </p>
                </div>
              </a>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
