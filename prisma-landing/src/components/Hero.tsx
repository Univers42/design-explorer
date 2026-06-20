import { motion } from "motion/react"
import { ArrowRight, Star, Zap, Heart, Asterisk } from "lucide-react"
import { BoomerangVideoBg } from "./BoomerangVideoBg"
import { Marquee } from "./Marquee"
import { MARQUEE_WORDS } from "@/data"

const ease = [0.16, 1, 0.3, 1] as const

/* Ransom-note styled headline: each letter clashes */
const TITLE = [
  { ch: "P", bg: "var(--color-chaos-pink)", fg: "var(--color-chaos-cream)", rot: -5, font: "font-anton" },
  { ch: "R", bg: "var(--color-chaos-lime)", fg: "var(--color-ink)", rot: 4, font: "font-archivo" },
  { ch: "I", bg: "var(--color-chaos-blue)", fg: "var(--color-chaos-cream)", rot: -3, font: "font-anton" },
  { ch: "S", bg: "var(--color-chaos-yellow)", fg: "var(--color-ink)", rot: 6, font: "font-archivo" },
  { ch: "M", bg: "var(--color-chaos-cyan)", fg: "var(--color-ink)", rot: -4, font: "font-anton" },
  { ch: "A", bg: "var(--color-chaos-orange)", fg: "var(--color-ink)", rot: 3, font: "font-archivo" },
]

function Sticker({
  className,
  rotate,
  children,
  bg,
}: {
  className?: string
  rotate: number
  children: React.ReactNode
  bg: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0, rotate: rotate + 40 }}
      animate={{ opacity: 1, scale: 1, rotate }}
      transition={{ duration: 0.6, delay: 0.9, ease, type: "spring", bounce: 0.5 }}
      className={`pointer-events-none absolute z-30 border-4 border-ink px-3 py-1.5 font-archivo text-xs uppercase tracking-wide shadow-brut ${className ?? ""}`}
      style={{ background: bg }}
    >
      {children}
    </motion.div>
  )
}

export function Hero() {
  const scroll = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="top" className="relative overflow-hidden bg-chaos-yellow pt-24 pb-0 sm:pt-28">
      {/* chaotic background layers */}
      <div className="pointer-events-none absolute inset-0 dot-grid opacity-50" />
      <div className="pointer-events-none absolute -left-24 top-40 h-72 w-72 animate-spin-slow rounded-full bg-chaos-pink/40 blur-2xl" />
      <div className="pointer-events-none absolute -right-20 top-10 h-64 w-64 animate-spin-slow rounded-full bg-chaos-cyan/50 blur-2xl" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        {/* badge row */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
          className="mb-6 flex flex-wrap items-center gap-3"
        >
          <span className="inline-flex animate-jitter items-center gap-1.5 border-[3px] border-ink bg-chaos-green px-3 py-1 font-mono text-xs font-bold uppercase shadow-[4px_4px_0_0_#0a0a0a]">
            <span className="h-2 w-2 animate-blink rounded-full bg-ink" /> NOW ACCEPTING WEIRDOS
          </span>
          <span className="inline-flex rotate-[-3deg] items-center gap-1.5 border-[3px] border-ink bg-chaos-cyan px-3 py-1 font-mono text-xs font-bold uppercase shadow-[4px_4px_0_0_#0a0a0a]">
            <Star className="h-3.5 w-3.5 fill-ink" /> CREATIVE STUDIO · EST. CHAOS
          </span>
        </motion.div>

        {/* ransom-note headline */}
        <h1 className="relative flex flex-wrap items-center gap-x-1 gap-y-2 leading-none">
          <span className="sr-only">Prisma</span>
          {TITLE.map((t, i) => (
            <motion.span
              key={i}
              aria-hidden
              initial={{ opacity: 0, y: 60, rotate: t.rot - 30 }}
              animate={{ opacity: 1, y: 0, rotate: t.rot }}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.08, ease, type: "spring", bounce: 0.4 }}
              className={`${t.font} inline-block border-4 border-ink px-2 text-[18vw] shadow-brut-lg sm:text-[15vw] lg:text-[12rem]`}
              style={{ background: t.bg, color: t.fg, lineHeight: 0.9 }}
            >
              {t.ch}
            </motion.span>
          ))}
          <motion.span
            initial={{ opacity: 0, scale: 0, rotate: -90 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.7, duration: 0.5, type: "spring", bounce: 0.6 }}
            className="ml-1 inline-block animate-wobble self-start text-chaos-pink"
          >
            <Asterisk className="h-10 w-10 sm:h-14 sm:w-14" strokeWidth={3} />
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.6, ease }}
          className="mt-2 max-w-2xl font-archivo text-2xl uppercase leading-[0.95] tracking-tight text-ink sm:text-4xl"
        >
          A worldwide network of artists{" "}
          <span className="bg-chaos-pink px-1 text-chaos-cream">bound by zero labels</span>{" "}
          and way too much passion.
        </motion.p>

        {/* video sticker frame + copy */}
        <div className="mt-8 grid items-start gap-6 lg:grid-cols-12">
          {/* video frame */}
          <motion.div
            initial={{ opacity: 0, y: 30, rotate: -4 }}
            animate={{ opacity: 1, y: 0, rotate: -2 }}
            transition={{ delay: 0.55, duration: 0.7, ease }}
            className="relative lg:col-span-7"
          >
            <div className="scanlines relative aspect-[16/10] overflow-hidden border-[6px] border-ink bg-ink shadow-brut-lg">
              <BoomerangVideoBg src="/prisma.mp4" className="animate-strobe" />
              <div className="pointer-events-none absolute inset-0 noise-overlay opacity-30 mix-blend-overlay" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-chaos-purple/40 via-transparent to-chaos-pink/20 mix-blend-screen" />
              {/* corner tape */}
              <span className="absolute left-3 top-3 z-20 border-2 border-ink bg-chaos-yellow px-2 py-0.5 font-mono text-[10px] font-bold uppercase shadow-[3px_3px_0_0_#0a0a0a]">
                REC ● LIVE FROM THE LAB
              </span>
            </div>
            {/* scattered stickers */}
            <Sticker className="-left-3 -top-4 hidden sm:block" rotate={-10} bg="var(--color-chaos-lime)">
              <span className="flex items-center gap-1">
                <Zap className="h-3.5 w-3.5 fill-ink" /> RAW &amp; UNFILTERED
              </span>
            </Sticker>
            <Sticker className="-bottom-5 -right-3" rotate={8} bg="var(--color-chaos-cyan)">
              <span className="flex items-center gap-1">
                <Heart className="h-3.5 w-3.5 fill-ink" /> 1.2K ARTISTS
              </span>
            </Sticker>
          </motion.div>

          {/* copy + ctas */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.7, ease }}
            className="lg:col-span-5"
          >
            <div className="rotate-[1deg] border-4 border-ink bg-chaos-cream p-5 shadow-brut">
              <p className="font-grotesk text-base font-medium leading-snug text-ink sm:text-lg">
                Prisma is a worldwide network of visual artists, filmmakers and
                storytellers bound not by place, status or labels — but by passion
                and the hunger to unlock potential through our wildly different
                perspectives.
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={() => scroll("#inquiries")}
                  className="group inline-flex cursor-pointer items-center justify-between gap-3 border-[3px] border-ink bg-chaos-pink px-5 py-3 font-archivo text-sm uppercase tracking-wide text-chaos-cream shadow-brut transition-transform hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-none"
                >
                  Join the lab
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-chaos-cream text-ink transition-transform group-hover:rotate-45">
                    <ArrowRight className="h-4 w-4" strokeWidth={3} />
                  </span>
                </button>
                <button
                  onClick={() => scroll("#workshops")}
                  className="inline-flex cursor-pointer items-center justify-center border-[3px] border-ink bg-chaos-yellow px-5 py-3 font-archivo text-sm uppercase tracking-wide text-ink shadow-brut transition-transform hover:-translate-y-0.5 active:translate-x-1 active:translate-y-1 active:shadow-none"
                >
                  See workshops
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* full-bleed marquee strip */}
      <div className="relative z-10 mt-10 border-y-4 border-ink bg-chaos-blue py-3">
        <Marquee>
          {MARQUEE_WORDS.map((w, i) => (
            <span
              key={i}
              className="mx-4 flex items-center gap-4 font-anton text-2xl uppercase tracking-tight text-chaos-cream sm:text-3xl"
            >
              {w}
              <Asterisk className="h-5 w-5 text-chaos-lime" strokeWidth={3} />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
