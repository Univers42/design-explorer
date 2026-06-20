import { useRef, useState } from "react"
import { ArrowRight, Play, Sparkles, Users, Radio } from "lucide-react"
import { motion } from "motion/react"
import { Button } from "@/components/ui/button"
import { stats } from "@/data"

const marqueeItems = [
  "LIVE ROOMS",
  "GROWTH EXPERIMENTS",
  "WEEKLY INSIGHTS",
  "TEAM ACTIVITY",
  "BLOCK ANALYTICS",
  "REAL-TIME PULSE",
]

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="top" className="relative overflow-hidden pt-6 pb-14">
      {/* floating geometric blocks */}
      <div
        className="float-y pointer-events-none absolute -left-10 top-24 hidden size-24 rotate-12 rounded-2xl border-[3px] border-ink bg-cyan md:block"
        style={{ ["--rot" as string]: "12deg" }}
        aria-hidden
      />
      <div
        className="float-y pointer-events-none absolute right-6 top-10 hidden size-16 -rotate-6 rounded-full border-[3px] border-ink bg-sun lg:block"
        style={{ ["--rot" as string]: "-6deg", animationDelay: "1.2s" }}
        aria-hidden
      />

      <div className="mx-auto max-w-7xl px-4">
        {/* marquee strip */}
        <div className="block block-sm mb-8 overflow-hidden bg-ink py-2">
          <div className="marquee-track">
            {[...marqueeItems, ...marqueeItems].map((m, i) => (
              <span
                key={i}
                className="label mx-6 text-sm text-neon"
              >
                {m} <span className="text-pink">✦</span>
              </span>
            ))}
          </div>
        </div>

        <div className="grid items-stretch gap-7 lg:grid-cols-12">
          {/* left: headline block */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <span className="label inline-flex items-center gap-2 rounded-full border-[3px] border-ink bg-neon px-4 py-1.5 text-xs">
              <Sparkles className="size-4" strokeWidth={3} /> Conference command center
            </span>

            <h1 className="display mt-5 text-[clamp(2.8rem,8vw,5.5rem)] uppercase">
              Run the whole
              <br />
              event in
              <span className="relative mx-2 inline-block">
                <span className="relative z-10 px-3 text-white">colour</span>
                <span className="absolute inset-0 -rotate-2 rounded-xl border-[3px] border-ink bg-purple" />
              </span>
              blocks.
            </h1>

            <p className="mt-6 max-w-xl text-lg font-medium leading-relaxed text-ink/80">
              PULSE is a loud, block-based dashboard for conference ops. Live
              rooms, growth experiments, weekly insights and team activity — every
              metric in its own high-contrast tile.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button variant="pink" size="lg" onClick={() => go("#rooms")}>
                Open dashboard <ArrowRight strokeWidth={3} />
              </Button>
              <Button variant="outline" size="lg" onClick={() => go("#pricing")}>
                See pricing
              </Button>
            </div>

            {/* stat blocks */}
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.08, duration: 0.4 }}
                  className={`block block-hover block-sm ${s.color} p-4`}
                >
                  <div className="font-display text-3xl font-bold tracking-tight">
                    {s.value}
                  </div>
                  <div className="mt-1 text-xs font-bold uppercase tracking-wide opacity-80">
                    {s.label}
                  </div>
                  <div className="mt-2 inline-block rounded-full border-2 border-ink bg-paper px-2 py-0.5 text-[10px] font-bold text-ink">
                    {s.delta}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* right: video block showpiece */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="block block-lg relative h-full overflow-hidden bg-ink">
              {/* top bar */}
              <div className="flex items-center justify-between border-b-[3px] border-paper/20 px-4 py-3">
                <div className="flex items-center gap-2">
                  <Radio className="size-4 text-neon" strokeWidth={3} />
                  <span className="label text-xs text-neon">Keynote · Live</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="size-3 rounded-full border-2 border-paper bg-pink" />
                  <span className="size-3 rounded-full border-2 border-paper bg-sun" />
                  <span className="size-3 rounded-full border-2 border-paper bg-neon" />
                </div>
              </div>

              {/* video / animated fallback */}
              <div className="relative aspect-[4/5] w-full overflow-hidden">
                {/* animated gradient fallback always behind */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "conic-gradient(from 0deg at 50% 50%, #39ff14, #00ffff, #bf00ff, #ff1493, #ffaa00, #39ff14)",
                    filter: "saturate(1.2)",
                    opacity: playing ? 0 : 1,
                    transition: "opacity 0.6s ease",
                  }}
                  aria-hidden
                />
                <video
                  ref={videoRef}
                  className="relative h-full w-full object-cover"
                  src="/hero.mp4"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  onPlaying={() => setPlaying(true)}
                  style={{ opacity: playing ? 1 : 0, transition: "opacity 0.6s ease" }}
                />
                {/* corner badge */}
                <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-xl border-[3px] border-ink bg-neon px-3 py-1.5">
                  <Users className="size-4 text-ink" strokeWidth={3} />
                  <span className="font-display text-sm font-bold text-ink">
                    4,820 watching
                  </span>
                </div>
                <div className="spin-slow absolute right-3 top-3 flex size-14 items-center justify-center rounded-full border-[3px] border-ink bg-sun">
                  <Play className="size-5 text-ink" strokeWidth={3} fill="#0b0b0f" />
                </div>
              </div>

              {/* bottom strip */}
              <div className="stripes h-4 w-full opacity-30" aria-hidden />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
