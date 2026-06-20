import { motion } from "motion/react"
import { Button } from "@/components/ui/button"
import {
  Squiggle,
  Triangle,
  Circle,
  HalfDisc,
  Zigzag,
  Cross,
  Star,
  DottedBlob,
} from "@/components/Shapes"
import { STATS } from "@/data"

const reduce = { duration: 0.5, ease: "easeOut" } as const

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b-[4px] border-ink bg-mcream pt-28 pb-20"
    >
      {/* ---- floating Memphis confetti (decorative) ---- */}
      <Star className="animate-spin-slow absolute left-[6%] top-[18%] hidden md:block" size={56} />
      <Triangle className="animate-bob absolute right-[10%] top-[16%] hidden md:block" size={64} />
      <Circle className="animate-wobble absolute left-[14%] bottom-[14%] hidden md:block" color="#1cb0f6" size={44} />
      <HalfDisc className="absolute right-[6%] bottom-[24%] hidden rotate-[20deg] md:block" size={70} />
      <Cross className="animate-wobble absolute left-[44%] top-[10%] hidden lg:block" size={36} />
      <Zigzag className="absolute right-[26%] bottom-[10%] hidden md:block" size={110} />
      <DottedBlob className="absolute left-[2%] top-[52%] hidden opacity-70 lg:block" size={64} />
      <Squiggle className="absolute right-[2%] top-[44%] hidden md:block" color="#6a5acd" size={90} />

      <div className="relative mx-auto max-w-[1100px] px-4 text-center sm:px-6">
        {/* eyebrow chip */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduce}
          className="mx-auto mb-7 inline-flex items-center gap-2 border-[3px] border-ink bg-myellow px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.22em] text-ink [box-shadow:4px_4px_0_0_var(--ink)]"
        >
          <span className="size-2.5 bg-mhotpink" aria-hidden />
          Design System · v8.0
        </motion.div>

        {/* headline */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ...reduce, delay: 0.05 }}
          className="font-black lowercase leading-[0.92] tracking-tight"
        >
          <span className="block text-[clamp(2.6rem,11vw,6.5rem)] text-duogreen [text-shadow:5px_5px_0_var(--ink)]">
            duolingo
          </span>
          <span className="m-text-outline block text-[clamp(2.6rem,11vw,6.5rem)]">
            design
          </span>
        </motion.h1>

        {/* description */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...reduce, delay: 0.12 }}
          className="mx-auto mt-7 max-w-[560px] text-lg font-semibold leading-relaxed text-muted-foreground"
        >
          A loud, playful visual reference for the language-learning design system —
          covering colors, typography, button variants, cards and UI components, all
          dressed in <span className="m-squiggle font-extrabold text-ink">Memphis</span> style.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...reduce, delay: 0.2 }}
          className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button asChild size="lg" variant="default">
            <a href="#colors">Get started</a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="#join">I already have an account</a>
          </Button>
        </motion.div>

        {/* stat ribbon */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...reduce, delay: 0.28 }}
          className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {STATS.map((s, i) => (
            <div
              key={s.label}
              className={`m-card bg-white px-3 py-5 ${i % 2 === 0 ? "tilt-l" : "tilt-r"}`}
            >
              <div className="text-3xl font-black text-mhotpink">{s.value}</div>
              <div className="mt-1 text-[11px] font-extrabold uppercase tracking-widest text-ink">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
