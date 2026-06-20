import { ArrowUpRight, Link as LinkIcon, Play } from "lucide-react"
import { motion } from "motion/react"
import { VideoBg } from "@/components/VideoBg"
import { AVATARS } from "@/data"

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen overflow-hidden md:h-screen md:min-h-[760px]"
    >
      {/* z-0: video background with aurora fallback */}
      <VideoBg src="/hero.mp4" className="z-0" />
      {/* subtle grid overlay */}
      <div className="grid-bg pointer-events-none absolute inset-0 z-[1]" />

      {/* z-2: content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col px-5 pb-16 pt-28 md:h-screen md:min-h-[760px] md:px-12 md:pb-20 md:pt-32">
        <div className="flex flex-1 flex-col justify-between">
          {/* Top: label */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="text-xs font-medium uppercase tracking-[0.34em] text-gold"
          >
            Futuristic
          </motion.p>

          {/* Main heading */}
          <div className="flex items-start gap-4 md:gap-6">
            <span className="mt-2 font-display text-sm text-muted-foreground md:mt-4">05</span>
            <div>
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease, delay: 0.05 }}
                className="font-display text-[2.75rem] font-light leading-[0.95] tracking-tight text-foreground md:text-[5.5rem]"
              >
                NEW DIGITAL
                <br />
                <span className="text-gradient text-glow">UNIVERSE</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease, delay: 0.18 }}
                className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base"
              >
                NeoVision renders hyper-realistic worlds in real time. Step inside,
                meet AI-driven avatars, and build the next reality.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease, delay: 0.28 }}
                className="mt-7 flex flex-wrap items-center gap-3"
              >
                <a
                  href="#platform"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-gold-2 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                  Get Started
                  <ArrowUpRight className="size-4" />
                </a>
                <a
                  href="#showcase"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-input px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:bg-white/5 focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
                >
                  <Play className="size-4 text-gold" />
                  Watch the vision
                </a>
              </motion.div>
            </div>
          </div>

          {/* Middle stat */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.36 }}
            className="flex flex-col md:items-center md:self-center"
          >
            <span className="font-display text-5xl font-light tracking-tight text-foreground md:text-6xl">
              47.2%
            </span>
            <span className="mt-1 text-xs uppercase tracking-[0.25em] text-muted-foreground">
              more reality
            </span>
          </motion.div>

          {/* Bottom bar */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.44 }}
            className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
          >
            <div>
              <p className="mb-2 text-xs uppercase tracking-[0.22em] text-muted-foreground">
                Trusted by creators
              </p>
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {AVATARS.map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt=""
                      loading="lazy"
                      className="size-9 rounded-full border-2 border-[#070b16] object-cover"
                    />
                  ))}
                </div>
                <span className="text-sm font-medium text-foreground">20+ studios</span>
              </div>
            </div>

            <div className="flex items-start gap-3 md:max-w-sm">
              <span className="grid size-11 shrink-0 cursor-default place-items-center rounded-full border border-input text-gold">
                <LinkIcon className="size-4" />
              </span>
              <p className="text-xs leading-relaxed text-muted-foreground md:text-sm">
                In this futuristic realm, users explore hyper-realistic virtual
                environments and interact with AI-driven avatars in real time.
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* gradient seam into next section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-32 bg-gradient-to-b from-transparent to-[#070b16]" />
    </section>
  )
}
