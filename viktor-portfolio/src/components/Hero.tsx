import { motion } from "motion/react"
import { ArrowRight, Star, CheckCircle2, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { VideoBg } from "@/components/VideoBg"
import { SPECS, TAGS } from "@/data"

const fade = {
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
}

export function Hero() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="top" className="relative isolate overflow-hidden pt-28 pb-16 sm:pt-32">
      {/* Cinematic video band (spec) — light-conversion framed, not full-bleed dark */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[1.5rem] border border-border shadow-[var(--shadow-lift)]">
          <div className="relative aspect-[16/10] sm:aspect-[16/7]">
            <VideoBg src="/hero.mp4" />
            {/* Desktop radial vignette + bottom fade for legibility */}
            <div className="pointer-events-none absolute inset-0 hidden sm:block bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(11,17,32,0.72)_100%)]" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#0b1120] via-[#0b1120]/70 to-transparent" />

            {/* Top counter: 1/01 + progress line + Next Project */}
            <div className="absolute inset-x-0 top-0 flex items-center justify-between px-5 py-4 sm:px-8">
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-white/70">
                Viktor-O // Portfolio
              </span>
              <div className="flex items-center gap-3">
                <span className="hidden h-px w-16 bg-white/40 sm:block" />
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-white">
                  1 / 01
                </span>
                <button
                  onClick={() => go("#engine")}
                  className="hidden cursor-pointer items-center gap-1 rounded-full border border-white/30 px-3 py-1 font-mono text-[0.7rem] uppercase tracking-widest text-white/90 transition hover:bg-white/10 sm:inline-flex outline-none focus-visible:ring-[3px] focus-visible:ring-accent/50"
                >
                  Next Project <ArrowRight className="size-3" />
                </button>
              </div>
            </div>

            {/* Headline + CTA over the video (conversion above the fold) */}
            <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-10">
              <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end">
                <div>
                  <motion.span
                    {...fade}
                    transition={{ duration: 0.5 }}
                    className="eyebrow text-accent"
                  >
                    Modern Architect · VK-01 React Engine
                  </motion.span>
                  <motion.h1
                    {...fade}
                    transition={{ duration: 0.6, delay: 0.05 }}
                    className="display mt-3 text-4xl font-extrabold uppercase tracking-tighter text-white sm:text-5xl lg:text-6xl"
                  >
                    Viktor-O <span className="text-accent">//</span>
                    <br className="hidden sm:block" /> Modern Architect
                  </motion.h1>
                  <motion.p
                    {...fade}
                    transition={{ duration: 0.6, delay: 0.12 }}
                    className="mt-4 max-w-[450px] text-sm font-light leading-relaxed text-white/85 sm:text-base"
                  >
                    I architect and ship conversion-tuned products on the VK-01
                    React engine — fixed scope, 99.99% uptime, live in days.
                    Book a free audit and see where your revenue is leaking.
                  </motion.p>
                </div>

                {/* Right column technical specs (spec) */}
                <motion.dl
                  {...fade}
                  transition={{ duration: 0.6, delay: 0.18 }}
                  className="hidden rounded-xl border border-white/15 bg-white/5 p-4 backdrop-blur-md lg:block"
                >
                  {SPECS.map((s) => (
                    <div
                      key={s.label}
                      className="flex items-center justify-between border-b border-white/20 py-2 last:border-b-0"
                    >
                      <dt className="font-mono text-[0.7rem] uppercase tracking-widest text-white/55">
                        {s.label}
                      </dt>
                      <dd className="font-mono text-xs font-medium text-white">
                        {s.value}
                      </dd>
                    </div>
                  ))}
                </motion.dl>
              </div>
            </div>
          </div>
        </div>

        {/* Conversion control bar directly under the hero band */}
        <motion.div
          {...fade}
          transition={{ duration: 0.6, delay: 0.24 }}
          className="card-surface -mt-8 relative z-10 mx-auto flex max-w-4xl flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="cta" size="lg" onClick={() => go("#book")}>
                Book your free audit <ArrowRight className="size-4" />
              </Button>
              <Button variant="outline" size="lg" onClick={() => go("#engine")}>
                <Play className="size-4" /> See the engine
              </Button>
            </div>
            <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-muted-foreground">
              {["No commitment", "Report in 48h", "You own the code"].map((t) => (
                <li key={t} className="flex items-center gap-1.5">
                  <CheckCircle2 className="size-3.5 text-[var(--color-success)]" />
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* Social proof preview */}
          <div className="flex items-center gap-3 sm:flex-col sm:items-end sm:text-right">
            <div className="flex">
              {[0, 1, 2, 3].map((i) => (
                <span
                  key={i}
                  className="grid size-8 -ml-2 first:ml-0 place-items-center rounded-full border-2 border-card bg-primary/90 font-mono text-[0.65rem] font-semibold text-primary-foreground"
                >
                  {["DR", "MH", "AB", "+"][i]}
                </span>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 text-[var(--color-urgency)]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="size-3.5 fill-current" />
                ))}
              </div>
              <p className="mt-0.5 text-xs font-medium text-muted-foreground">
                <span className="text-foreground font-semibold">120+ teams</span> shipped on VK-01
              </p>
            </div>
          </div>
        </motion.div>

        {/* Pill tags (spec) */}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {TAGS.map((t) => (
            <span
              key={t}
              className="rounded-full border border-border bg-card px-3 py-1 font-mono text-[0.7rem] uppercase tracking-widest text-muted-foreground"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
