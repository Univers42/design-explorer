import { useEffect, useMemo, useState } from "react"
import { motion } from "motion/react"
import { ArrowRight, Play, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { stats } from "@/data"

const letterBlock = {
  initial: { y: 120, opacity: 0 },
  animate: {
    y: 0,
    opacity: 1,
    transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] as const },
  },
}

// Synthwave "sun" with horizontal slits.
function SynthSun() {
  return (
    <svg
      viewBox="0 0 200 200"
      className="size-full"
      aria-hidden
      style={{ filter: "drop-shadow(0 0 40px rgba(255,46,151,0.6))" }}
    >
      <defs>
        <linearGradient id="sun" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe46b" />
          <stop offset="42%" stopColor="#ff7ac0" />
          <stop offset="100%" stopColor="#8a4dff" />
        </linearGradient>
        <clipPath id="slits">
          {[...Array(9)].map((_, i) => (
            <rect
              key={i}
              x="0"
              y={108 + i * (92 / 9)}
              width="200"
              height={Math.max(1.5, 5 - i * 0.45)}
            />
          ))}
          <rect x="0" y="0" width="200" height="108" />
        </clipPath>
      </defs>
      <circle cx="100" cy="100" r="78" fill="url(#sun)" clipPath="url(#slits)" />
    </svg>
  )
}

// Geometric "NM" wordmark in the spirit of the spec's blocky NHM logo.
function NeoMark() {
  return (
    <motion.svg
      viewBox="0 0 580 100"
      className="h-12 w-auto md:h-20"
      initial={{ scale: 1.04, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut", staggerChildren: 0.06 }}
      aria-label="NM"
      style={{ filter: "drop-shadow(0 0 14px rgba(25,227,255,0.55))" }}
    >
      <g fill="#d7fbff">
        {/* N */}
        <g>
          <motion.polygon variants={letterBlock} points="0,0 14,0 14,100 0,100" />
          <motion.polygon variants={letterBlock} points="200,0 214,0 214,100 200,100" />
          <motion.polygon variants={letterBlock} points="0,0 33,0 214,100 181,100" />
        </g>
        {/* M */}
        <g transform="translate(300,0)">
          <motion.polygon variants={letterBlock} points="0,0 14,0 14,100 0,100" />
          <motion.polygon variants={letterBlock} points="266,0 280,0 280,100 266,100" />
          <motion.polygon variants={letterBlock} points="0,0 26,0 153,100 127,100" />
          <motion.polygon variants={letterBlock} points="254,0 280,0 153,100 127,100" />
        </g>
      </g>
    </motion.svg>
  )
}

function Stars() {
  const stars = useMemo(
    () =>
      [...Array(46)].map(() => ({
        left: Math.random() * 100,
        top: Math.random() * 62,
        size: Math.random() * 2 + 1,
        delay: Math.random() * 3,
      })),
    []
  )
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {stars.map((s, i) => (
        <span
          key={i}
          className="twinkle absolute rounded-full bg-white"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  )
}

export function Hero({ onWatch }: { onWatch: () => void }) {
  const [clock, setClock] = useState("")
  useEffect(() => {
    const t = setInterval(() => {
      const d = new Date()
      setClock(
        d.toLocaleTimeString("en-GB", { hour12: false }) + " // 66,000,000 BCE"
      )
    }, 1000)
    return () => clearInterval(t)
  }, [])

  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col overflow-hidden"
    >
      {/* deep-space gradient + stars */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_-10%,rgba(138,77,255,0.28),transparent_55%)]" />
      <Stars />

      {/* synth sun */}
      <div className="pointer-events-none absolute left-1/2 top-[18%] z-0 size-[min(60vw,520px)] -translate-x-1/2">
        <SynthSun />
      </div>

      {/* grid horizon floor */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[42vh] overflow-hidden">
        <div className="grid-horizon absolute inset-x-[-20%] bottom-0 h-[120%]" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(to_top,#070417,transparent)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-[#19e3ff] shadow-[0_0_24px_4px_rgba(25,227,255,0.8)]" />
      </div>

      {/* header bar */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-col px-5 pt-24 md:px-8 md:pt-28">
        <div className="flex items-end justify-between gap-6">
          <NeoMark />
          <div className="hidden font-hud text-[11px] uppercase tracking-[0.25em] text-[#9b93cf] sm:block">
            <p className="neon-cyan">{clock}</p>
            <p className="mt-1 text-right text-[#6f689c]">UPLINK · STABLE</p>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1 font-hud text-[10px] uppercase tracking-[0.3em] text-[#7d76b3] md:text-[11px]">
          <span className="text-[#ff2e97]">NATURA</span>
          <span>HISTORY</span>
          <span>MUSEUM</span>
          <ArrowRight className="size-3.5" strokeWidth={1} />
          <span className="text-[#19e3ff]">EST. 198X · FUTURE WING</span>
        </div>
      </div>

      {/* center hero copy */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 py-12 md:px-8">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="font-hud text-xs uppercase tracking-[0.4em] text-[#19e3ff]"
        >
          ◈ NATURAL HISTORY, REPROGRAMMED ◈
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 max-w-4xl font-display text-[13vw] font-black uppercase leading-[0.85] tracking-tight sm:text-7xl md:text-8xl"
        >
          <span className="glitch text-chrome" data-text="DEEP TIME">
            DEEP TIME
          </span>
          <br />
          <span className="text-synth">IN NEON</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-6 max-w-xl font-body text-base leading-relaxed text-[#bdb6e8] md:text-lg"
        >
          The Neo Museum is a natural-history archive rebuilt for the future-past.
          Five chapters of life on Earth — dinosaurs, fossils, marine giants —
          rendered as live holograms over a synthwave grid. Glass not included.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.8 }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <Button size="lg" onClick={() => go("#book")}>
            Book your uplink <ArrowRight className="size-4" />
          </Button>
          <Button size="lg" variant="outline" onClick={onWatch}>
            <Play className="size-4" /> Watch the trailer
          </Button>
        </motion.div>

        {/* stat HUD strip */}
        <motion.dl
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95, duration: 0.8 }}
          className="mt-14 grid max-w-3xl grid-cols-2 gap-px border border-[rgba(138,77,255,0.3)] bg-[rgba(138,77,255,0.25)] sm:grid-cols-4"
        >
          {stats.map((s) => (
            <div key={s.label} className="bg-[rgba(7,4,23,0.85)] p-4">
              <dd className="font-display text-2xl font-bold text-chrome md:text-3xl">
                {s.value}
              </dd>
              <dt className="mt-1 font-hud text-[9px] uppercase tracking-[0.2em] text-[#7d76b3]">
                {s.label}
              </dt>
            </div>
          ))}
        </motion.dl>
      </div>

      {/* scroll cue */}
      <button
        onClick={() => go("#chapters")}
        className="relative z-20 mx-auto mb-6 flex cursor-pointer flex-col items-center gap-1 font-hud text-[10px] uppercase tracking-[0.3em] text-[#6f689c] transition-colors hover:text-[#19e3ff]"
      >
        Enter the archive
        <ChevronDown className="size-4 animate-bounce" />
      </button>
    </section>
  )
}
