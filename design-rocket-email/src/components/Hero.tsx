import { useRef, useState } from "react"
import { motion } from "motion/react"
import { ArrowRight, Star, MousePointerClick, MailCheck } from "lucide-react"
import { PressButton } from "@/components/ui/PressButton"

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  return (
    <section
      id="top"
      className="relative overflow-hidden px-3 pb-16 pt-28 sm:px-5 sm:pt-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* The desk panel — tooled leather with stitched seam */}
        <div className="surface-leather stitched tex-grain relative rounded-[28px] p-5 sm:p-8 lg:p-12">
          {/* corner rivets */}
          {[
            "left-3 top-3",
            "right-3 top-3",
            "left-3 bottom-3",
            "right-3 bottom-3",
          ].map((pos) => (
            <span
              key={pos}
              className={`rivet absolute ${pos} z-[4] h-3 w-3 rounded-full`}
            />
          ))}

          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            {/* ---- Left: copy ---- */}
            <div className="relative">
              {/* brass eyebrow plate */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
                className="brass-plate shimmer mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em]"
                style={{
                  backgroundImage:
                    "linear-gradient(110deg,#fff4cf 0%,#f6e3a6 20%,#e9c969 40%,#d4a93c 55%,#e9c969 75%,#b3852a 100%)",
                }}
              >
                <Star className="h-3.5 w-3.5 fill-current" />
                The handcrafted email studio
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.08,
                  ease: [0.2, 0.8, 0.2, 1],
                }}
                className="font-display text-[clamp(2.6rem,7vw,4.8rem)] font-bold leading-[0.98] tracking-tight text-parchment-50 emboss"
              >
                Email marketing,
                <br />
                <span className="italic text-brass-300">forged by hand.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.16,
                  ease: [0.2, 0.8, 0.2, 1],
                }}
                className="mt-6 max-w-xl text-[17px] leading-relaxed text-parchment-200/90"
              >
                Compose campaigns on a real letterpress, wire journeys with
                brass dials, and watch your list grow in a leather-bound ledger.
                Postmark Forge is the tactile email tool that turns every send
                into a piece of craft.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.24,
                  ease: [0.2, 0.8, 0.2, 1],
                }}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <PressButton
                  asChildHref="#cta"
                  className="px-8 py-4 text-[18px]"
                >
                  Start Forging Free
                  <ArrowRight
                    className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
                    strokeWidth={2.5}
                  />
                </PressButton>
                <PressButton variant="leather" asChildHref="#showcase">
                  See the press
                </PressButton>
              </motion.div>

              {/* engraved stat strip */}
              <motion.dl
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="mt-10 flex flex-wrap gap-x-8 gap-y-4"
              >
                {[
                  { v: "99.2%", l: "inbox placement", I: MailCheck },
                  { v: "42%", l: "avg. open rate", I: MousePointerClick },
                  { v: "28k+", l: "makers shipping", I: Star },
                ].map((s) => (
                  <div key={s.l} className="flex items-center gap-2.5">
                    <s.I className="h-5 w-5 text-brass-400" strokeWidth={2} />
                    <div>
                      <dd className="font-display text-2xl font-bold leading-none text-brass-300 emboss">
                        {s.v}
                      </dd>
                      <dt className="mt-1 text-xs uppercase tracking-wider text-parchment-300/70">
                        {s.l}
                      </dt>
                    </div>
                  </div>
                ))}
              </motion.dl>
            </div>

            {/* ---- Right: brass-framed video screen on the desk ---- */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
              className="relative"
            >
              {/* wax seal pinned to the corner */}
              <div className="wax-seal float-slow absolute -left-3 -top-3 z-20 flex h-16 w-16 -rotate-12 items-center justify-center rounded-full text-center text-[9px] font-bold uppercase leading-tight tracking-wider text-red-50/90">
                Sealed
                <br />&<br />
                Sent
              </div>

              {/* brass picture frame */}
              <div
                className="brass-plate relative rounded-[22px] p-3"
                style={{ boxShadow: "0 30px 60px -20px rgba(0,0,0,0.75)" }}
              >
                <div className="frame-inset relative aspect-[4/3] overflow-hidden rounded-[14px] bg-leather-900">
                  {/* animated-gradient fallback (always present; video covers it on play) */}
                  <div
                    aria-hidden
                    className="shimmer absolute inset-0"
                    style={{
                      backgroundImage:
                        "linear-gradient(125deg,#3a2c1d 0%,#5c4630 18%,#b3852a 38%,#e9c969 52%,#b3852a 66%,#5c4630 84%,#3a2c1d 100%)",
                      backgroundSize: "220% 220%",
                    }}
                  />
                  <video
                    ref={videoRef}
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                      playing ? "opacity-100" : "opacity-0"
                    }`}
                    src="/hero.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    onPlaying={() => setPlaying(true)}
                  />
                  {/* glass glare over the screen */}
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 z-10"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 32%), linear-gradient(0deg, rgba(28,19,11,0.55) 0%, rgba(28,19,11,0) 40%)",
                    }}
                  />
                  {/* little engraved caption plate */}
                  <div className="absolute bottom-3 left-3 z-20 rounded-md bg-leather-900/70 px-2.5 py-1 backdrop-blur-sm">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-brass-300">
                      ● Live · Campaign #0427
                    </span>
                  </div>
                </div>

                {/* frame rivets */}
                {[
                  "left-1.5 top-1.5",
                  "right-1.5 top-1.5",
                  "left-1.5 bottom-1.5",
                  "right-1.5 bottom-1.5",
                ].map((p) => (
                  <span
                    key={p}
                    className={`rivet absolute ${p} h-2.5 w-2.5 rounded-full`}
                  />
                ))}
              </div>

              {/* engraved brass nameplate under the frame */}
              <div className="brass-plate mx-auto mt-4 w-fit rounded-lg px-5 py-1.5">
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-leather-900">
                  The Letterpress · Model F-3
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
