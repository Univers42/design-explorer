import { Zap, ArrowUpRight } from "lucide-react"
import { motion } from "motion/react"
import { HeroVideo } from "@/components/HeroVideo"
import { LogoCloud } from "@/components/LogoCloud"

const HLS_SRC =
  "https://customer-cbeadsgr09pnsezs.cloudflarestream.com/697945ca6b876878dba3b23fbd2f1561/manifest/video.m3u8"
const MP4_FALLBACK = "/_videos/v1/f0c78f536d5f21a047fb7792723a36f9d647daa1"

const fade = {
  hidden: { opacity: 0, y: 22 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
}

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 md:pt-40">
      <div className="relative z-20 mx-auto max-w-4xl px-5 text-center">
        {/* Announcement pill */}
        <motion.div
          custom={0}
          variants={fade}
          initial="hidden"
          animate="show"
          className="inline-flex items-center gap-2.5 rounded-full glass-pill py-1.5 pl-1.5 pr-4 text-sm"
        >
          <span className="grid size-6 place-items-center rounded-full brand-gradient text-white glow-purple">
            <Zap className="size-3.5" fill="currentColor" />
          </span>
          <span className="text-white/70">
            Used by founders. Loved by devs.
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          custom={1}
          variants={fade}
          initial="hidden"
          animate="show"
          className="mt-7 text-[48px] font-bold leading-[1.02] tracking-tight md:text-[80px]"
        >
          <span className="block text-white">Your Vision,</span>
          <span className="block text-gradient">Our Digital Reality.</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          custom={2}
          variants={fade}
          initial="hidden"
          animate="show"
          className="mx-auto mt-6 max-w-2xl text-lg text-white/80 md:text-xl"
        >
          We turn bold ideas into modern designs that don't just look amazing,
          they grow your business fast.
        </motion.p>

        {/* CTA */}
        <motion.div
          custom={3}
          variants={fade}
          initial="hidden"
          animate="show"
          className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <div className="rounded-full glass p-1">
            <a
              href="#contact"
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-white py-2 pl-6 pr-2 text-base font-semibold text-black transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
            >
              Book a 15-min call
              <span className="grid size-8 place-items-center rounded-full brand-gradient text-white transition-transform group-hover:rotate-45">
                <ArrowUpRight className="size-4" />
              </span>
            </a>
          </div>
          <a
            href="#work"
            className="cursor-pointer rounded-full px-6 py-3 text-base font-medium text-white/70 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-g2/60"
          >
            See our work
          </a>
        </motion.div>
      </div>

      {/* Hero video — overlaps behind the text via negative margin */}
      <div className="relative z-10 -mt-[60px] md:-mt-[150px]">
        <HeroVideo src={HLS_SRC} fallbackSrc={MP4_FALLBACK} />
      </div>

      {/* Logo cloud sits immediately below the video */}
      <LogoCloud />
    </section>
  )
}
