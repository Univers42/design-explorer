import { motion } from "motion/react"
import { ArrowRight, Star } from "lucide-react"
import { HeroVideoBg } from "@/components/HeroVideoBg"
import { HERO_VIDEO } from "@/data"

export function Hero({ onContact }: { onContact: () => void }) {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      <HeroVideoBg src={HERO_VIDEO} />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-28 pb-20 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="liquid-glass mb-7 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium tracking-wide text-white/80"
        >
          <span className="flex">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-3 fill-white text-white" />
            ))}
          </span>
          AI-native design studio · trusted by 120+ brands
        </motion.div>

        <h1 className="max-w-4xl font-heading text-5xl text-white text-balance sm:text-7xl lg:text-8xl">
          Luxury websites,{" "}
          <span className="text-white/70">designed by AI</span>, perfected by
          people.
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 max-w-xl text-lg leading-relaxed text-white/75 text-pretty sm:text-xl"
        >
          We craft editorial, liquid-glass digital experiences for ambitious
          brands — generated at the speed of AI, finished with the taste of a
          senior studio.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
        >
          <button
            onClick={onContact}
            className="liquid-glass-strong group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-7 py-4 text-base font-medium text-white transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            Start your project
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </button>
          <button
            onClick={() => scrollTo("#work")}
            className="liquid-glass inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-7 py-4 text-base font-medium text-white/90 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
          >
            View our work
          </button>
        </motion.div>
      </div>

      {/* scroll cue */}
      <div className="pointer-events-none absolute inset-x-0 bottom-6 z-10 flex justify-center">
        <div className="h-10 w-6 rounded-full border border-white/30 p-1">
          <motion.span
            className="mx-auto block h-2 w-1 rounded-full bg-white/70"
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </div>
    </section>
  )
}
