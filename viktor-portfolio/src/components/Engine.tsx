import { ArrowRight } from "lucide-react"
import { Reveal } from "@/components/Reveal"
import { Button } from "@/components/ui/button"
import { VideoBg } from "@/components/VideoBg"

const BLOCKS = [
  {
    n: "01",
    label: "Core Architecture",
    body: "Typed React 19 + TS 6 core, edge-resident and modular. Composable by design so features ship without rewrites.",
  },
  {
    n: "02",
    label: "Performance Metrics",
    body: "0.8s median first paint · 100/100 Lighthouse · autoscaling 0 → 10M requests with zero cold starts.",
  },
]

export function Engine() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="engine" className="scroll-mt-28 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[1.5rem] border border-border shadow-[var(--shadow-lift)]">
            <div className="relative aspect-[16/10] sm:aspect-[16/8]">
              <VideoBg src="/engine.mp4" />
              {/* Elliptical vignette for legibility (spec) */}
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,transparent_20%,rgba(11,17,32,0.8)_100%)]" />

              <div className="absolute inset-x-0 top-0 flex items-center justify-between px-5 py-4 sm:px-8">
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-white/70">
                  02 // Flagship
                </span>
                <button
                  onClick={() => go("#top")}
                  className="inline-flex cursor-pointer items-center gap-1 font-mono text-[0.7rem] uppercase tracking-widest text-white/85 transition hover:text-white outline-none focus-visible:ring-[3px] focus-visible:ring-accent/50 rounded-md px-1"
                >
                  <ArrowRight className="size-3 rotate-180" /> Back home
                </button>
              </div>

              <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-10">
                <div className="mt-10 grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-start">
                  <h2 className="display text-4xl font-extrabold uppercase leading-[0.85] text-white sm:text-6xl lg:text-7xl">
                    Projecty
                    <br /> Engine
                  </h2>
                  <div className="lg:text-right">
                    <p className="ml-auto max-w-sm text-sm font-light leading-relaxed text-white/85">
                      The flagship React engine behind every Viktor-O build —
                      typed, edge-resident and conversion-instrumented so your
                      product ships fast and keeps converting.
                    </p>
                    <button
                      onClick={() => go("#book")}
                      className="mt-4 cursor-pointer border-b border-white/60 pb-0.5 font-mono text-xs uppercase tracking-widest text-white transition hover:border-accent hover:text-accent outline-none focus-visible:ring-[3px] focus-visible:ring-accent/50"
                    >
                      Read more
                    </button>
                  </div>
                </div>

                <div className="grid gap-px overflow-hidden rounded-xl border border-white/15 bg-white/10 backdrop-blur-md sm:grid-cols-2">
                  {BLOCKS.map((b) => (
                    <div key={b.n} className="bg-[#0b1120]/40 p-5">
                      <span className="font-mono text-[0.7rem] uppercase tracking-widest text-accent">
                        {b.n} // {b.label}
                      </span>
                      <p className="mt-2 text-sm font-light leading-relaxed text-white/85">
                        {b.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            <span className="italic">Updated 2026</span> · Flagship Project · VK-01
          </p>
          <Button variant="cta" onClick={() => go("#book")}>
            Build on VK-01 <ArrowRight className="size-4" />
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
