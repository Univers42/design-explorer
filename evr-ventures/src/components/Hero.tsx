import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ArrowRight, X } from "lucide-react"
import { MENU_LINKS, PARTNERS } from "@/data"
import { cn } from "@/lib/utils"

function scrollTo(href: string) {
  if (href === "#top") {
    window.scrollTo({ top: 0, behavior: "smooth" })
    return
  }
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
}

function PartnerMarquee() {
  const row = [...PARTNERS, ...PARTNERS]
  return (
    <div className="relative z-10 px-6 md:px-10">
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-foreground">
          Our Partners
        </span>
        <span className="hidden text-xs font-medium uppercase tracking-[0.2em] text-foreground md:inline">
          Backed by 30+ global brands
        </span>
      </div>
      <div className="marquee-track mt-4 overflow-hidden border-t border-foreground/10 py-5">
        <div className="flex w-max animate-marquee items-center gap-12">
          {row.map((p, i) => (
            <span
              key={`${p}-${i}`}
              className="text-base font-medium uppercase tracking-[0.18em] text-foreground/80"
            >
              {p}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

function MenuOverlay({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="menu"
          initial={{ clipPath: "circle(0% at 80px 40px)" }}
          animate={{ clipPath: "circle(150% at 80px 40px)" }}
          exit={{ clipPath: "circle(0% at 80px 40px)" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-50 flex flex-col bg-foreground"
        >
          <div className="relative flex items-center justify-between px-6 py-6 md:px-10">
            <button
              onClick={onClose}
              className="inline-flex cursor-pointer items-center gap-3 rounded-full border border-background/30 px-5 py-2.5 text-xs font-medium uppercase tracking-widest text-background transition-colors hover:bg-background/5"
            >
              <X className="h-4 w-4" />
              Close
            </button>
            <span className="absolute left-1/2 -translate-x-1/2 text-2xl font-bold tracking-wider text-background">
              EVR
            </span>
            <span className="hidden text-xs font-medium uppercase tracking-[0.2em] text-background/50 md:inline">
              Trusted since 2014
            </span>
          </div>

          <nav className="flex flex-1 flex-col justify-center px-6 md:px-10">
            {MENU_LINKS.map((link, i) => (
              <motion.button
                key={link.label}
                initial={{ opacity: 0, x: -60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{
                  delay: 0.15 + i * 0.08,
                  duration: 0.6,
                  ease: [0.25, 1, 0.5, 1],
                }}
                onClick={() => {
                  onClose()
                  setTimeout(() => scrollTo(link.href), 320)
                }}
                className="group flex items-center justify-between border-b border-background/10 py-5 text-left"
              >
                <span className="font-light -tracking-[0.06em] text-background text-[clamp(2rem,5vw,4.5rem)] transition-transform duration-300 group-hover:translate-x-1">
                  {link.label}
                </span>
                <ArrowRight className="h-8 w-8 text-background transition-transform duration-300 group-hover:translate-x-1" />
              </motion.button>
            ))}
          </nav>

          <div className="flex items-center justify-between px-6 py-8 md:px-10">
            <span className="text-xs uppercase tracking-[0.2em] text-background/40">
              Evolve Responsible Ventures
            </span>
            <span className="text-xs uppercase tracking-[0.2em] text-background/40">
              © 2026
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function ProgressCircle() {
  const [pct, setPct] = useState(0)
  const radius = 54
  const circumference = 2 * Math.PI * radius

  useEffect(() => {
    const t = setTimeout(() => setPct(75), 500)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="mt-8 lg:mt-0 lg:max-w-xs lg:pb-4">
      <div className="flex items-start gap-5">
        <div className="relative h-[120px] w-[120px] shrink-0">
          <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
            <circle
              cx="60"
              cy="60"
              r={radius}
              fill="none"
              stroke="hsl(var(--foreground) / 0.15)"
              strokeWidth="3"
            />
            <circle
              cx="60"
              cy="60"
              r={radius}
              fill="none"
              stroke="hsl(var(--foreground))"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={circumference - (pct / 100) * circumference}
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-lg font-medium text-foreground">
            75%
          </span>
        </div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-foreground/70">
        Guiding organizations toward lasting environmental performance through
        actionable strategy and measurable outcomes.
      </p>
    </div>
  )
}

export function Hero() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [videoReady, setVideoReady] = useState(false)

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [menuOpen])

  return (
    <section id="top" className="relative flex h-svh min-h-[640px] flex-col overflow-hidden">
      {/* Video / animated-gradient fallback */}
      <div className="absolute inset-0 z-0">
        <div
          className={cn(
            "hero-fallback absolute inset-0 transition-opacity duration-700",
            videoReady ? "opacity-0" : "opacity-100"
          )}
        />
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onPlaying={() => setVideoReady(true)}
          className={cn(
            "h-full w-full object-cover object-[37%_center] transition-opacity duration-700",
            videoReady ? "opacity-100" : "opacity-0"
          )}
        >
          <source src="/hero.mp4" type="video/mp4" />
        </video>
      </div>

      {/* Navigation */}
      <header className="relative z-10 flex items-center justify-between px-6 py-6 md:px-10">
        <button
          onClick={() => setMenuOpen(true)}
          className="inline-flex cursor-pointer items-center gap-3 rounded-full border border-foreground/30 px-5 py-2.5 text-xs font-medium uppercase tracking-widest text-foreground backdrop-blur-sm transition-colors hover:bg-foreground/10"
        >
          <span className="flex flex-col gap-1">
            <span className="h-[2px] w-7 bg-foreground" />
            <span className="h-[2px] w-7 bg-foreground" />
          </span>
          Menu
        </button>

        <span className="absolute left-1/2 -translate-x-1/2 text-2xl font-bold tracking-wider text-foreground">
          EVR
        </span>

        <div className="hidden items-center gap-3 md:flex">
          <button
            onClick={() => document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })}
            className="cursor-pointer rounded-full border border-foreground/30 px-5 py-2.5 text-xs font-medium uppercase tracking-widest text-foreground backdrop-blur-sm transition-colors hover:bg-foreground/10"
          >
            About Us
          </button>
          <button
            onClick={() => document.querySelector("#approach")?.scrollIntoView({ behavior: "smooth" })}
            className="cursor-pointer rounded-full border border-foreground/30 px-5 py-2.5 text-xs font-medium uppercase tracking-widest text-foreground backdrop-blur-sm transition-colors hover:bg-foreground/10"
          >
            Services
          </button>
          <button
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="cursor-pointer rounded-full bg-gradient-to-r from-[hsl(220,70%,78%)] to-[hsl(40,80%,82%)] px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-black transition-transform hover:scale-[1.03]"
          >
            Get Started
          </button>
        </div>
      </header>

      {/* Main content */}
      <div className="relative z-10 flex flex-1 flex-col justify-start px-6 pt-6 pb-2 md:justify-end md:px-10 md:pt-0 md:pb-16">
        <div className="flex items-center gap-2">
          <ArrowRight className="h-4 w-4 text-foreground" />
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-foreground">
            Evolve Responsible Ventures
          </span>
        </div>

        <div className="mt-6 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <h1 className="-tracking-[0.2em] leading-[0.9] text-foreground">
            <span className="block font-light text-[clamp(2rem,6vw,5rem)]">
              Navigating the
            </span>
            <span className="block font-light text-[clamp(2rem,6vw,5rem)]">
              route to impactful
            </span>
            <span className="block font-display text-[clamp(2rem,6vw,5rem)]">
              regeneration
            </span>
          </h1>

          <ProgressCircle />
        </div>
      </div>

      {/* Partner marquee */}
      <div className="relative z-10 pb-6">
        <PartnerMarquee />
      </div>

      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} />
    </section>
  )
}
