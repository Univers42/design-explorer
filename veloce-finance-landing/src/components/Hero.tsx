import { useRef, useState } from "react"
import { motion, useReducedMotion } from "motion/react"
import { ChevronDown, Star } from "lucide-react"
import { Reveal } from "./Reveal"
import { TactileButton } from "./TactileButton"
import { HeroCard } from "./HeroCard"

export function Hero({ onCta }: { onCta: () => void }) {
  const [videoReady, setVideoReady] = useState(false)
  const reduce = useReducedMotion()
  const ctaRef = useRef<HTMLDivElement>(null)

  // Magnetic CTA: nudges toward the pointer (a hover micro-interaction).
  function magnet(e: React.MouseEvent) {
    if (reduce || !ctaRef.current) return
    const r = ctaRef.current.getBoundingClientRect()
    const x = (e.clientX - (r.left + r.width / 2)) * 0.18
    const y = (e.clientY - (r.top + r.height / 2)) * 0.18
    ctaRef.current.style.transform = `translate(${x}px, ${y}px)`
  }
  function magnetReset() {
    if (ctaRef.current) ctaRef.current.style.transform = "translate(0,0)"
  }

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col overflow-hidden"
    >
      {/* video bg + animated-gradient fallback */}
      <div className="absolute inset-0 z-0">
        <div className="hero-fallback absolute inset-0" />
        <video
          className={`absolute inset-0 h-full w-full object-cover object-[10%_center] transition-opacity duration-700 md:object-center ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
          src="/hero.mp4"
          autoPlay
          loop
          muted
          playsInline
          onPlaying={() => setVideoReady(true)}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/45 to-white/85" />
      </div>

      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pt-16 pb-24 md:px-12">
        {/* rating pill */}
        <Reveal>
          <div className="tactile mb-7 inline-flex items-center gap-2 rounded-full border border-[rgba(0,4,31,0.1)] bg-white/80 px-4 py-1.5 backdrop-blur">
            <span className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="h-3.5 w-3.5 fill-[#f59e0b] text-[#f59e0b]"
                />
              ))}
            </span>
            <span className="font-inter text-sm text-[#49484f]">
              4.9 · 38k reviews
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <h1 className="max-w-3xl text-center font-manrope text-4xl font-medium leading-[1.05] tracking-[-0.03em] text-[#010828] md:text-6xl lg:text-7xl">
            Fast payments, your way at{" "}
            <span className="brand-grad">lightspeed.</span>
          </h1>
        </Reveal>

        <Reveal delay={0.12}>
          <p className="mt-6 max-w-xl text-center font-inter text-lg text-[#49484f]">
            Veloce turns every transfer into a tap. Real-time settlement,
            zero-fee sends, and feedback you can feel — built on micro-interactions.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
            <div
              ref={ctaRef}
              onMouseMove={magnet}
              onMouseLeave={magnetReset}
              className="transition-transform duration-150 ease-out"
            >
              <TactileButton
                onClick={onCta}
                className="h-13 px-8 text-base"
              >
                Get the app
              </TactileButton>
            </div>
            <TactileButton variant="outline" onClick={onCta} className="h-13 px-7">
              See how it works
            </TactileButton>
          </div>
        </Reveal>

        <div className="mt-14 w-full max-w-sm">
          <HeroCard />
        </div>
      </div>

      {/* scroll cue */}
      <motion.div
        aria-hidden
        animate={reduce ? {} : { y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10 mx-auto mb-6 text-[#49484f]"
      >
        <ChevronDown className="h-6 w-6" />
      </motion.div>

      {/* fade-out into next section */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  )
}
