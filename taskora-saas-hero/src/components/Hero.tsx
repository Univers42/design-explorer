import { motion } from "motion/react"
import { Star, ArrowRight } from "lucide-react"
import { HeroVideoBg } from "./HeroVideoBg"
import { DashboardPreview } from "./DashboardPreview"

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-ink pb-24 pt-28 text-paper sm:pb-32 sm:pt-36"
    >
      <HeroVideoBg />

      {/* Swiss hairline grid overlay — the structural signature, on top of video */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] mx-auto hidden max-w-[1280px] px-8 md:block"
      >
        <div className="grid h-full grid-cols-12">
          {Array.from({ length: 13 }).map((_, i) => (
            <span
              key={i}
              className="col-span-1 border-l border-white/[0.06] last:border-r"
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Index marker — Swiss editorial detail */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex items-center justify-between border-b border-white/15 pb-4"
        >
          <span className="label text-white/50">Taskora — Workspace OS</span>
          <span className="label text-white/50">Fig. 01 / Hero</span>
        </motion.div>

        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            className="inline-flex items-center gap-2 border border-white/20 px-3 py-1.5"
          >
            <Star className="size-3.5 fill-accent text-accent" />
            <span className="label text-white/80">
              Trusted by +30,000 clients globally
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.08 }}
            className="mt-7 text-5xl font-extrabold leading-[0.95] tracking-swiss text-white sm:text-6xl md:text-7xl lg:text-[80px]"
          >
            Simplify Your{" "}
            <span className="font-serif text-[1.06em] font-normal italic text-accent">
              Workflow.
            </span>
            <br className="hidden sm:block" /> Stay Focused.
          </motion.h1>

          {/* Subhead */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.16 }}
            className="mx-auto mt-6 max-w-xl text-base text-white/55 sm:text-lg"
          >
            Taskora helps teams manage projects, tasks, and deadlines with clarity.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.24 }}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <a
              href="#contact"
              className="group inline-flex cursor-pointer items-center gap-2 bg-white px-7 py-3.5 text-sm font-bold text-ink transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#e8401e]"
            >
              Book a Free Demo
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
            <a
              href="#features"
              className="label cursor-pointer border border-white/25 px-7 py-4 text-white/80 transition-colors hover:border-white hover:text-white"
            >
              See how it works
            </a>
          </motion.div>
        </div>

        {/* Dashboard product shot */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.32 }}
          className="mx-auto mt-16 max-w-5xl sm:mt-20"
        >
          <DashboardPreview />
        </motion.div>
      </div>
    </section>
  )
}
