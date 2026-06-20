import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import { ArrowDown, Sparkles } from "lucide-react"
import { useRef } from "react"
import { chapters } from "@/data"

export function Hero() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })
  // Parallax: copy drifts up, glow layer drifts down — depth.
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -120])
  const glowY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section
      id="prologue"
      ref={ref}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-5 pt-28 pb-20"
    >
      {/* Animated story aurora */}
      <motion.div
        style={{ y: glowY }}
        className="pointer-events-none absolute inset-0"
        aria-hidden
      >
        <div className="aurora aurora-a absolute -left-[10%] top-[6%] h-[46vw] w-[46vw]" />
        <div className="aurora aurora-b absolute right-[-12%] top-[24%] h-[42vw] w-[42vw]" />
        <div className="aurora aurora-c absolute bottom-[-18%] left-1/3 h-[40vw] w-[40vw]" />
      </motion.div>

      {/* Grain + vignette cinematic overlays */}
      <div className="grain pointer-events-none absolute inset-0" aria-hidden />
      <div className="vignette pointer-events-none absolute inset-0" aria-hidden />

      <motion.div
        style={{ y: copyY, opacity: fade }}
        className="relative z-10 mx-auto max-w-4xl text-center"
      >
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mx-auto mb-7 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-4 py-1.5 backdrop-blur"
        >
          <Sparkles size={14} className="text-primary" />
          <span className="font-chapter text-[10px] text-muted-foreground">
            A story told in light
          </span>
        </motion.div>

        <motion.h1
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
          className="font-story text-balance text-[clamp(2.7rem,8vw,6rem)] font-light leading-[0.95] tracking-tight text-foreground"
        >
          Every great setup
          <br />
          tells a <span className="ink-warm italic">story</span> in{" "}
          <span className="ink-cool italic">glow</span>.
        </motion.h1>

        <motion.p
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
          className="mx-auto mt-7 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg"
        >
          Three chapters, one workspace. Scroll through the journey of
          Hardware, Studio and Motion — each told in its own colour of light.
        </motion.p>

        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.32 }}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <a
            href="#chapters"
            className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Begin the story
            <ArrowDown
              size={16}
              className="transition-transform group-hover:translate-y-0.5"
            />
          </a>
          <a
            href="#setup"
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border px-7 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            See the setup
          </a>
        </motion.div>

        {/* Chapter dramatis personae */}
        <motion.div
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.46 }}
          className="mx-auto mt-14 flex max-w-2xl items-stretch justify-center gap-3"
        >
          {chapters.map((c) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              className="group flex flex-1 cursor-pointer flex-col items-start gap-2 rounded-2xl border border-border bg-card/50 p-4 text-left backdrop-blur transition-colors hover:border-white/25"
            >
              <span
                className="h-1.5 w-10 rounded-full"
                style={{ background: c.gradient }}
              />
              <span className="font-mono text-[10px] tracking-[0.3em] text-muted-foreground">
                {c.index}
              </span>
              <span className="font-story text-base text-foreground">
                {c.title}
              </span>
            </a>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2"
        aria-hidden
      >
        <div className="flex flex-col items-center gap-2 text-muted-foreground">
          <span className="font-chapter text-[9px]">Scroll</span>
          <motion.span
            animate={reduce ? {} : { y: [0, 7, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="block h-7 w-[1px] bg-gradient-to-b from-foreground/50 to-transparent"
          />
        </div>
      </motion.div>
    </section>
  )
}
