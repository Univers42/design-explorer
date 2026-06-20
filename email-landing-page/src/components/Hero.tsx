import { motion } from "motion/react"
import { ArrowRight, Apple, Sparkles, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { InboxMockup } from "./InboxMockup"

const ease = [0.22, 1, 0.36, 1] as const

export function Hero() {
  return (
    <section id="top" className="relative px-4 pb-20 pt-32 sm:pt-40">
      {/* fixed container guide lines (per spec) */}
      <div className="pointer-events-none fixed inset-y-0 left-1/2 z-[5] hidden w-px -translate-x-[calc(50%+34rem)] bg-white/[0.06] md:block" />
      <div className="pointer-events-none fixed inset-y-0 left-1/2 z-[5] hidden w-px translate-x-[calc(-50%+34rem)] bg-white/[0.06] md:block" />

      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
        <div className="text-center lg:text-left">
          <motion.a
            href="#features"
            onClick={(e) => {
              e.preventDefault()
              document.querySelector("#features")?.scrollIntoView({ behavior: "smooth" })
            }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }}
            className="surface-glass shadow-press sheen mx-auto inline-flex w-fit cursor-pointer items-center gap-2 rounded-full px-4 py-1.5 lg:mx-0"
          >
            <Sparkles className="size-3.5 text-gold" />
            <span className="text-xs font-semibold tracking-wide text-silver-2">
              Now with on-device AI triage
            </span>
            <ArrowRight className="size-3.5 text-silver/60" />
          </motion.a>

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.08 }}
            className="font-display mt-6 text-[2.7rem] font-extrabold leading-[0.98] tracking-tight sm:text-6xl lg:text-[4.6rem]"
          >
            <span className="text-chrome block">The inbox,</span>
            <span className="text-gilded block">rendered in real depth.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.16 }}
            className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-silver/70 sm:text-lg lg:mx-0"
          >
            Aura is the AI-native email client that triages, drafts, and ships
            replies in seconds — every thread modeled as a tactile, depth-mapped
            object you can actually feel.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.24 }}
            className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:items-start lg:justify-start"
          >
            <Button
              size="lg"
              className="w-full sm:w-auto"
              onClick={() => document.querySelector("#cta")?.scrollIntoView({ behavior: "smooth" })}
            >
              <Apple className="size-5" />
              Download for Mac
            </Button>
            <Button
              variant="metal"
              size="lg"
              className="w-full sm:w-auto"
              onClick={() => document.querySelector("#showcase")?.scrollIntoView({ behavior: "smooth" })}
            >
              See it move
              <ArrowRight className="size-4" />
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, ease, delay: 0.34 }}
            className="mt-7 flex items-center justify-center gap-3 lg:justify-start"
          >
            <div className="flex">
              {[0, 1, 2, 3, 4].map((i) => (
                <span
                  key={i}
                  className="surface-metal -ml-2 flex size-8 items-center justify-center rounded-full text-[10px] font-bold text-silver-2 shadow-press first:ml-0"
                >
                  {String.fromCharCode(65 + i)}
                </span>
              ))}
            </div>
            <div className="text-left">
              <div className="flex gap-0.5">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="size-3.5 fill-gold text-gold" />
                ))}
              </div>
              <span className="text-xs text-silver/60">Loved by 40,000+ inbox dwellers</span>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.2 }}
        >
          <InboxMockup />
        </motion.div>
      </div>
    </section>
  )
}
