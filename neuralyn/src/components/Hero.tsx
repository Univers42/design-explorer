import { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"
import { ArrowRight } from "lucide-react"
import { AuroraBackground } from "./AuroraBackground"
import { DashboardMock } from "./DashboardMock"

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  })

  const textY = useTransform(scrollYProgress, [0, 1], [0, -200])
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const dashY = useTransform(scrollYProgress, [0, 1], [0, -250])

  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden pb-24"
    >
      <AuroraBackground />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-4 pt-28 text-center md:pt-36">
        {/* Tag pill */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="liquid-glass mb-6 flex items-center gap-2 rounded-lg px-3 py-2"
        >
          <span className="rounded-md bg-fg px-2 py-0.5 text-sm font-medium text-bg">
            New
          </span>
          <span className="text-sm font-medium text-muted-foreground">
            Say hello to Neuralyn Aurora v3.2
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glow-text mb-3 max-w-4xl text-5xl font-medium leading-tight tracking-[-2px] md:text-7xl md:leading-[1.1]"
        >
          Your insights.
          <br />
          One clear{" "}
          <span className="font-serif italic font-normal text-iridescent">
            overview.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8 max-w-xl text-lg font-normal leading-7 text-muted-foreground opacity-90"
        >
          Neuralyn helps teams track metrics, goals,
          <br className="hidden sm:block" /> and progress with neural precision.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col items-center gap-3 sm:flex-row"
        >
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => go("#pricing")}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full btn-aurora px-8 py-3.5 text-base font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aurora-cyan/80"
          >
            Get started for free
            <ArrowRight className="size-4.5" />
          </motion.button>
          <button
            onClick={() => go("#showcase")}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border px-7 py-3.5 text-base font-medium text-fg transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aurora-cyan/60"
          >
            See it live
          </button>
        </motion.div>

        {/* Style label as parallax group control */}
        <motion.div style={{ y: textY, opacity: textOpacity }} className="h-0" />
      </div>

      {/* Dashboard + video band — full bleed */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="relative z-10 mt-16 w-screen"
        style={{ marginLeft: "calc(-50vw + 50%)", aspectRatio: "16 / 9" }}
      >
        {/* Background video, aurora-tinted */}
        <video
          className="absolute inset-0 size-full object-cover opacity-70"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster=""
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>
        {/* aurora wash over the video for cohesion */}
        <div className="absolute inset-0 bg-[linear-gradient(120deg,color-mix(in_oklab,var(--color-aurora-violet)_35%,transparent),transparent_45%,color-mix(in_oklab,var(--color-aurora-cyan)_30%,transparent))] mix-blend-screen" />

        {/* Dashboard mock, luminosity-blended + parallax */}
        <motion.div
          style={{ y: dashY }}
          className="absolute left-1/2 top-1/2 w-[90%] max-w-5xl -translate-x-1/2 -translate-y-1/2"
        >
          <div
            className="overflow-hidden rounded-2xl holo-ring shadow-[0_40px_120px_-30px_rgba(155,92,255,0.6)]"
            style={{ mixBlendMode: "luminosity" }}
          >
            <DashboardMock />
          </div>
        </motion.div>

        {/* bottom fade into page */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-40 bg-gradient-to-t from-bg to-transparent" />
      </motion.div>
    </section>
  )
}
