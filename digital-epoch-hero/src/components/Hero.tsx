import { motion } from "motion/react"
import { ArrowUpRight, ChevronRight } from "lucide-react"
import { NAV_LINKS } from "@/data"

/*
  HERO — Swiss / International Typographic Style showpiece.
  - Strict grid scaffold with visible column gridlines + corner registration marks
  - Mono micro-labels, oversized Space Grotesk display headline, single red accent
  - Spec video lives in a sharp-cornered paper frame (square corners, hairline rule)
  - Floating bottom bar reworked as a Swiss square-edged control strip
*/
export function Hero() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-5 pt-14 pb-10 md:px-10 md:pt-20">
        {/* Top meta row */}
        <div className="flex items-end justify-between rule-top border-line pt-4">
          <span className="label">Index — 00 / Foundation</span>
          <span className="label hidden tabular sm:block">EPOCH ⟶ 2026</span>
        </div>

        {/* Headline grid */}
        <div className="grid grid-cols-12 gap-x-4 pt-10 md:pt-16">
          <div className="col-span-12 lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="label mb-6 flex items-center gap-3"
            >
              <span className="inline-block size-2 bg-accent" />
              Designing the decentralized web
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[42px] leading-[0.96] font-medium tracking-[-0.03em] text-ink md:text-[72px] lg:text-[88px]"
            >
              Foundation of the
              <br />
              <span className="text-accent">new</span> digital epoch
            </motion.h1>
          </div>

          <div className="col-span-12 mt-8 lg:col-span-4 lg:mt-0 lg:pt-6">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="max-w-[42ch] border-l border-line pl-5 text-[15px] leading-relaxed text-mute md:text-[16px]"
            >
              Designing products, powering ecosystems and laying the foundation
              of a decentralized web for enterprises, builders and communities
              alike.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-8 flex flex-wrap items-center gap-3 pl-5"
            >
              <button
                onClick={() => go("#contact")}
                className="group flex h-12 cursor-pointer items-center gap-2 bg-ink px-7 font-mono text-[12px] font-medium uppercase tracking-[0.12em] text-paper transition-colors hover:bg-accent"
              >
                Contact us
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <button
                onClick={() => go("#products")}
                className="flex h-12 cursor-pointer items-center px-5 font-mono text-[12px] font-medium uppercase tracking-[0.12em] text-ink underline-offset-4 transition-colors hover:text-accent hover:underline"
              >
                Read the index
              </button>
            </motion.div>
          </div>
        </div>

        {/* Framed video panel — Swiss square frame, hairline rule, gridlines */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-12 border border-line bg-ink md:mt-16"
        >
          {/* registration corner marks */}
          <Corner className="-left-px -top-px" />
          <Corner className="-right-px -top-px rotate-90" />
          <Corner className="-left-px -bottom-px -rotate-90" />
          <Corner className="-right-px -bottom-px rotate-180" />

          <div className="relative h-[360px] w-full overflow-hidden md:h-[560px]">
            {/* animated gradient fallback shown until video plays */}
            <div className="absolute inset-0 z-0 animate-pulse bg-[radial-gradient(circle_at_30%_30%,#2a2a2a,#0a0a0a)]" />
            <video
              autoPlay
              loop
              muted
              playsInline
              poster=""
              className="absolute inset-0 z-10 h-full w-full scale-105 object-cover transition-transform duration-1000"
            >
              <source src="/epoch.mp4" type="video/mp4" />
            </video>

            {/* Swiss overlay grid — figure caption + index, NO heavy scrim */}
            <div className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between p-5 md:p-8">
              <div className="flex items-start justify-between">
                <span className="bg-paper px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ink">
                  Fig. 01 — Network in motion
                </span>
                <span className="bg-accent px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-white">
                  Live
                </span>
              </div>
              <div className="flex items-end justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-paper/80">
                  Decentralized rails · realtime
                </span>
                <span className="font-display text-[44px] leading-none font-semibold text-paper/90 md:text-[64px]">
                  ∞
                </span>
              </div>
            </div>
          </div>

          {/* Floating control strip — Swiss square edges, hairline border */}
          <div className="absolute -bottom-7 left-1/2 z-30 hidden -translate-x-1/2 lg:block">
            <nav className="flex items-center gap-1 border border-line bg-paper p-1.5 shadow-[6px_6px_0_0_var(--color-ink)]">
              <span className="flex size-9 items-center justify-center bg-ink text-paper">
                <span className="font-mono text-[14px] leading-none">✦</span>
              </span>
              {NAV_LINKS.slice(0, 2).map((l) => (
                <button
                  key={l.label}
                  onClick={() => go(l.href)}
                  className="cursor-pointer px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-mute transition-colors hover:text-ink"
                >
                  {l.label}
                </button>
              ))}
              <button
                onClick={() => go("#contact")}
                className="group flex cursor-pointer items-center gap-1 border border-line bg-paper px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                Get in touch
                <ChevronRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>
            </nav>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function Corner({ className }: { className?: string }) {
  return (
    <span
      className={`pointer-events-none absolute z-30 size-3 border-l-2 border-t-2 border-accent ${className ?? ""}`}
    />
  )
}
