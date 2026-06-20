import { motion } from "motion/react"
import { ArrowRight, Play, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { HlsVideoBg } from "@/components/HlsVideoBg"

const VIDEO_HLS =
  "https://stream.mux.com/00wwU8iEUebzpgbQDy3hAz9QTjkehT66uHU6Sd0201eBIQ.m3u8"

export function Hero() {
  return (
    <section id="top" className="relative min-h-dvh w-full overflow-hidden">
      <HlsVideoBg src={VIDEO_HLS} />
      {/* Scrim for legibility (Liquid Glass over video) */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/35 to-[#0F172A]/55" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/70 to-transparent" />

      {/* Hero content — bottom-left per spec */}
      <div className="absolute bottom-0 left-0 max-w-3xl p-6 pb-14 md:p-12 md:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="glass inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium text-white/85">
            <Sparkles className="size-3.5 text-pink" />
            Generative video, now in 4K
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl md:text-7xl"
        >
          Cinematic video,
          <br />
          <span className="text-gradient">generated.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-5 max-w-xl text-base text-white/75 md:text-lg"
        >
          Direct a shot in plain language, refine it on a timeline, and export
          broadcast-ready video in minutes. The generative studio for modern
          teams.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-8 flex flex-col gap-3 sm:flex-row"
        >
          <Button
            asChild
            size="lg"
            className="cursor-pointer rounded-full bg-gradient-to-r from-pink to-blue px-7 text-base text-white hover:opacity-90"
          >
            <a href="#start">
              Start creating free
              <ArrowRight />
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="glass cursor-pointer rounded-full border-white/15 px-7 text-base text-white hover:bg-white/10 hover:text-white"
          >
            <a href="#showcase">
              <Play />
              Watch the reel
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}
