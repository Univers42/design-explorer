import { motion } from "motion/react"
import { ArrowRight, Sparkles, Star } from "lucide-react"
import { HeroVideoBg } from "./HeroVideoBg"
import { TypingMessages } from "./TypingMessages"
import { Button } from "@/components/ui/button"
import { stats } from "@/data"

const EASE = [0.16, 1, 0.3, 1] as const

function scrollTo(href: string) {
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth", block: "start" })
}

export function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center bg-[#F3F4ED] pt-24 md:pt-32">
      {/* Video background + phone-screen typing overlay */}
      <div className="absolute inset-0 z-0">
        <HeroVideoBg />
        <TypingMessages />
      </div>

      {/* Hero copy */}
      <div className="pointer-events-none relative z-20 mx-auto flex w-full max-w-4xl flex-col items-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="pointer-events-auto mb-6 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-4 py-1.5 backdrop-blur-md"
        >
          <Sparkles className="size-3.5 text-[#0871E7]" />
          <span className="font-sans text-[12px] font-medium tracking-wide text-[#1a1a1a]/80">
            The calm messenger — one note a day
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: EASE }}
          className="font-instrument mb-6 text-[38px] leading-[0.85] tracking-tight text-[#1a1a1a] md:text-[56px] lg:text-[72px]"
        >
          Short notes. <br /> Daily calm.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: EASE }}
          className="mx-auto max-w-xl font-sans text-[16px] leading-relaxed font-normal text-[#1a1a1a]/70 md:text-[18px]"
        >
          Linked with a single anonymous peer. One message every day. A quiet
          rhythm in the digital noise.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.55, ease: EASE }}
          className="pointer-events-auto mt-8 flex flex-col items-center gap-3 sm:flex-row"
        >
          <Button size="lg" onClick={() => scrollTo("#access")}>
            Get your dot.
            <ArrowRight className="size-4" />
          </Button>
          <Button variant="outline" size="lg" onClick={() => scrollTo("#features")}>
            See what's inside
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8, ease: EASE }}
          className="mt-5 flex items-center gap-2"
        >
          <div className="flex">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} className="size-4 fill-[#EA580C] text-[#EA580C]" />
            ))}
          </div>
          <span className="font-sans text-[13px] text-[#1a1a1a]/60">
            4.9 from 12,000+ quiet minds
          </span>
        </motion.div>
      </div>

      {/* Stat strip — Feature-Rich: dense, scannable proof bar */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1, ease: EASE }}
        className="relative z-20 mt-auto mb-10 w-full max-w-3xl px-6 pt-16"
      >
        <div className="grid grid-cols-2 divide-x divide-y divide-black/10 overflow-hidden rounded-3xl border border-black/10 bg-white/70 backdrop-blur-md sm:grid-cols-4 sm:divide-y-0">
          {stats.map((s) => (
            <div key={s.label} className="px-4 py-5 text-center">
              <div className="font-instrument text-[34px] leading-none tracking-tight text-[#0871E7]">
                {s.value}
              </div>
              <div className="mt-1 font-sans text-[12px] tracking-wide text-[#1a1a1a]/60">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
