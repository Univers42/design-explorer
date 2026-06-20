import { ArrowRight, Play, Sparkles } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import { VideoBg } from "./VideoBg"
import { SplitText } from "./SplitText"

const SPLIT_PROPS = {
  tag: "h1" as const,
  delay: 60,
  duration: 0.8,
  ease: [0.16, 1, 0.3, 1],
  from: { opacity: 0, y: 40 },
  to: { opacity: 1, y: 0 },
  threshold: 0.1,
  rootMargin: "0px",
  textAlign: "center" as const,
}

export function Hero() {
  const reduced = useReducedMotion()

  const scrollTo = (sel: string) =>
    document.querySelector(sel)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="top" className="relative flex min-h-screen flex-col lg:h-screen lg:overflow-hidden">
      {/* Full-bleed generative video background (same-origin, see Dockerfile) */}
      <VideoBg src="/hero.mp4" />

      {/* Legibility scrim — keeps thin type readable over bright video frames */}
      <div className="absolute inset-0 z-[5] bg-gradient-to-b from-[#070a12]/55 via-[#070a12]/25 to-[#070a12]/90" />

      {/* Foreground */}
      <div className="relative z-10 flex flex-1 flex-col">
        {/* spacer for fixed nav */}
        <div className="h-20 shrink-0" />

        <div className="flex flex-1 flex-col items-center justify-center px-4 pt-8 pb-12 text-center sm:px-6 sm:pt-12 sm:pb-10 lg:pt-16 lg:pb-12">
          {/* Badge */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="liquid-glass mb-5 flex items-center gap-2.5 rounded-full px-3 py-1.5 sm:px-4"
          >
            <Sparkles size={13} className="text-accent" />
            <span className="text-xs text-white/80 sm:text-sm">Welcome to Slate 2.4!</span>
            <span className="text-white/50">|</span>
            <a
              href="#resources"
              onClick={(e) => {
                e.preventDefault()
                scrollTo("#resources")
              }}
              className="group inline-flex cursor-pointer items-center gap-1 text-xs text-white/70 transition-colors hover:text-white sm:text-sm"
            >
              Read Guide
              <ArrowRight
                size={13}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </motion.div>

          {/* Animated heading — the showpiece */}
          <div
            className="flex flex-col"
            style={{
              fontSize: "clamp(36px, 8vw, 76px)",
              letterSpacing: "-1.5px",
              lineHeight: 1.1,
              fontWeight: 200,
              textShadow: "0 2px 20px rgba(0,0,0,0.3)",
            }}
          >
            <SplitText {...SPLIT_PROPS} text="Grow Your Team" className="text-white" />
            <div style={{ marginTop: "-0.15em" }}>
              <SplitText
                {...SPLIT_PROPS}
                delay={70}
                text="Thriving"
                className="text-motion-gradient"
              />
            </div>
          </div>

          {/* Subtext */}
          <p
            className="hero-fade-up mb-7 mt-5 max-w-md px-2 leading-relaxed text-white/65"
            style={{
              fontSize: "clamp(13px, 1.5vw, 17px)",
              lineHeight: 1.6,
              animationDelay: "0.6s",
            }}
          >
            Build a thriving hub where your smartest ideas grow
            <br className="hidden sm:block" />
            smoothly, and your dreams arrive sooner than ever.
          </p>

          {/* CTAs */}
          <div
            className="hero-fade-up flex flex-col items-center gap-3 sm:flex-row"
            style={{ animationDelay: "0.85s" }}
          >
            <a
              href="#start"
              onClick={(e) => {
                e.preventDefault()
                scrollTo("#start")
              }}
              className="group relative inline-flex cursor-pointer items-center gap-2 overflow-hidden rounded-xl bg-white px-6 py-3 text-sm font-normal text-[#070a12] transition-transform duration-300 hover:scale-[1.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span className="relative z-10">Start today</span>
              <ArrowRight size={16} className="relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
              {/* sheen sweep */}
              <span className="pointer-events-none absolute inset-0 z-0 -translate-x-[120%] skew-x-[-12deg] bg-gradient-to-r from-transparent via-black/10 to-transparent transition-transform duration-700 group-hover:translate-x-[220%]" />
            </a>
            <a
              href="#products"
              onClick={(e) => {
                e.preventDefault()
                scrollTo("#products")
              }}
              className="liquid-glass inline-flex cursor-pointer items-center gap-2 rounded-xl px-6 py-3 text-sm font-light text-white/90 transition-transform duration-300 hover:scale-[1.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              style={{ background: "rgba(255,255,255,0.14)" }}
            >
              <Play size={15} className="fill-white/90" />
              See it in motion
            </a>
          </div>

          {/* Stat strip */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.05, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 grid grid-cols-3 gap-6 sm:gap-12"
          >
            {[
              { k: "120k+", v: "teams in motion" },
              { k: "4.9/5", v: "average rating" },
              { k: "60ms", v: "feels instant" },
            ].map((s) => (
              <div key={s.v} className="text-center">
                <div className="text-xl font-light text-white sm:text-2xl">{s.k}</div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.18em] text-white/45 sm:text-xs">
                  {s.v}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll cue */}
        <div className="relative z-10 hidden justify-center pb-6 lg:flex">
          <motion.div
            animate={reduced ? undefined : { y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="flex h-9 w-5 items-start justify-center rounded-full border border-white/30 p-1"
          >
            <span className="block h-2 w-0.5 rounded-full bg-white/70" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
