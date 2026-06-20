import { motion } from "motion/react"
import { ArrowDown, Star, Heart, Zap, Skull, Flame } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Marquee } from "@/components/Marquee"
import { marqueeWords, stats } from "@/data"

const stickers = [
  { Icon: Star, top: "14%", left: "8%", rot: -18, bg: "var(--color-chaos-yellow)", anim: "spin-slow" },
  { Icon: Heart, top: "22%", left: "86%", rot: 14, bg: "var(--color-chaos-pink)", anim: "wobble" },
  { Icon: Zap, top: "68%", left: "5%", rot: 8, bg: "var(--color-chaos-green)", anim: "float-y" },
  { Icon: Skull, top: "74%", left: "90%", rot: -12, bg: "var(--color-chaos-cyan)", anim: "jitter" },
  { Icon: Flame, top: "44%", left: "92%", rot: 20, bg: "var(--color-chaos-orange)", anim: "float-y" },
]

export function Hero() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="top" className="relative overflow-hidden pt-24 pb-0">
      {/* animated chaos-mesh background — the "video" hero fallback */}
      <div aria-hidden className="chaos-mesh absolute inset-0 -z-10 opacity-90" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-25 mix-blend-multiply"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, rgba(0,0,0,.5) 0 2px, transparent 2px 9px)",
        }}
      />

      {/* scattered stickers — z-index chaos, random rotation */}
      {stickers.map(({ Icon, top, left, rot, bg, anim }, i) => (
        <div
          key={i}
          aria-hidden
          className={`pointer-events-none absolute z-20 hidden place-items-center border-[3px] border-ink shadow-hard sm:grid ${anim}`}
          style={{
            top,
            left,
            transform: `rotate(${rot}deg)`,
            background: bg,
            width: 64,
            height: 64,
          }}
        >
          <Icon className="size-8" />
        </div>
      ))}

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        {/* sticker badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, rotate: -3 }}
          transition={{ type: "spring", stiffness: 200, damping: 12 }}
          className="mx-auto mb-6 inline-flex w-full justify-center"
        >
          <span className="inline-flex items-center gap-2 border-[3px] border-ink bg-paper px-4 py-2 font-mono text-xs font-bold uppercase shadow-hard">
            <span className="size-3 animate-pulse rounded-full bg-chaos-pink" />
            est. 4ever &middot; chaos is curated
          </span>
        </motion.div>

        {/* the showpiece headline */}
        <div className="text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-black leading-[0.82] tracking-tighter"
          >
            <span className="block text-[clamp(3.2rem,13vw,11rem)] text-paper text-shadow-pop">
              DIGITAL
            </span>
            <span className="relative block">
              <span className="jitter inline-block bg-chaos-yellow px-3 text-[clamp(3.2rem,13vw,11rem)] text-ink shadow-hard-lg">
                ART
              </span>
              <span className="ml-2 inline-block -rotate-3 text-[clamp(3.2rem,13vw,11rem)] text-stroke text-paper">
                GONE
              </span>
            </span>
            <span className="font-shade block text-[clamp(2.6rem,11vw,9rem)] text-chaos-cyan">
              FERAL
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25 }}
            className="mx-auto mt-7 max-w-2xl border-[3px] border-ink bg-paper px-5 py-3 font-mono text-base font-bold sm:text-lg"
          >
            the maximalist gallery for the terminally online. drop your pixels, glitch
            the grid, and sell 1/1s to the loudest corner of the internet.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            <Button size="lg" variant="default" onClick={() => go("#gallery")}>
              enter the chaos
            </Button>
            <Button size="lg" variant="ink" onClick={() => go("#join")}>
              drop a pixel
              <ArrowDown className="size-5" />
            </Button>
          </motion.div>

          {/* stat stickers */}
          <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((s, i) => {
              const bgs = [
                "bg-chaos-pink",
                "bg-chaos-green",
                "bg-chaos-cyan",
                "bg-chaos-yellow",
              ]
              const rots = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2"]
              return (
                <div
                  key={s.label}
                  className={`${bgs[i]} ${rots[i]} border-[3px] border-ink p-4 shadow-hard`}
                >
                  <div className="font-black text-3xl sm:text-4xl">{s.value}</div>
                  <div className="font-mono text-xs font-bold uppercase">{s.label}</div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* full-bleed marquee strip */}
      <div className="mt-14 border-y-[3px] border-ink bg-ink py-3 text-paper">
        <Marquee items={marqueeWords} />
      </div>
    </section>
  )
}
