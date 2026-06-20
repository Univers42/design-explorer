import { motion } from "motion/react"
import { ArrowDownRight, ArrowUpRight } from "lucide-react"
import { HlsVideoBg } from "./HlsVideoBg"
import { Circle, HalfCircle, Square, Triangle } from "./Shapes"

const VIDEO_SRC =
  "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8"

const ease = [0.25, 0.1, 0.25, 1] as const

function Line({
  children,
  delay = 0,
}: {
  children: React.ReactNode
  delay?: number
}) {
  return (
    <span className="block overflow-hidden">
      <motion.span
        className="block"
        initial={{ y: "110%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 0.7, ease, delay }}
      >
        {children}
      </motion.span>
    </span>
  )
}

export function Hero() {
  const go = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b-2 border-ink pt-24 sm:pt-28"
    >
      {/* Decorative geometry floating in the background */}
      <Circle
        color="blue"
        className="anim-float absolute -left-16 top-32 hidden h-44 w-44 opacity-90 md:block"
      />
      <div className="anim-spin-slow absolute -right-10 top-24 hidden h-40 w-40 md:block">
        <Triangle color="#f0c020" className="h-full w-full" />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 pb-16 sm:px-6 lg:grid-cols-12 lg:pb-24">
        {/* LEFT: headline + meta */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, filter: "blur(8px)" }}
            animate={{ opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.7, ease }}
            className="mb-6 flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 border-2 border-ink bg-yellow px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-widest shadow-hard-sm">
              <span className="h-2.5 w-2.5 rounded-full bg-ink" />
              Series B · Confidential
            </span>
            <span className="border-2 border-ink bg-cream px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-widest">
              February 2026
            </span>
          </motion.div>

          <h1 className="font-display text-[clamp(3.2rem,11vw,8.5rem)] font-black uppercase leading-[0.86] tracking-tighter">
            <Line delay={0.05}>
              <span className="text-ink">The</span>{" "}
              <span className="text-red">OS</span>
            </Line>
            <Line delay={0.14}>
              <span className="text-blue">for the</span>
            </Line>
            <Line delay={0.23}>
              <span className="bg-ink px-2 text-cream">Factory</span>{" "}
              <span className="text-ink">floor</span>
            </Line>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.5 }}
            className="mt-7 max-w-xl font-body text-lg font-medium leading-relaxed text-ink/80"
          >
            FORMA connects every machine, predicts every failure, and turns the
            industrial floor into one programmable system. <strong>312 plants
            live. $4.2M ARR. 218% growth.</strong>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.6 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <button
              onClick={() => go("#round")}
              className="press inline-flex items-center gap-2 border-2 border-ink bg-red px-6 py-3.5 font-mono text-sm font-bold uppercase tracking-wide text-cream shadow-hard"
            >
              View the round
              <ArrowUpRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => go("#product")}
              className="press inline-flex items-center gap-2 border-2 border-ink bg-cream px-6 py-3.5 font-mono text-sm font-bold uppercase tracking-wide shadow-hard"
            >
              See the product
              <ArrowDownRight className="h-4 w-4" />
            </button>
          </motion.div>

          {/* Mini stat row */}
          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            className="mt-12 grid max-w-lg grid-cols-3 border-2 border-ink bg-cream shadow-hard-sm"
          >
            {[
              { k: "$4.2M", v: "ARR" },
              { k: "94%", v: "NRR" },
              { k: "14", v: "Countries" },
            ].map((s, i) => (
              <div
                key={s.v}
                className={`px-4 py-4 ${i < 2 ? "border-r-2 border-ink" : ""}`}
              >
                <dt className="font-display text-3xl font-black leading-none">
                  {s.k}
                </dt>
                <dd className="mt-1 font-mono text-[11px] font-bold uppercase tracking-widest text-ink/60">
                  {s.v}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* RIGHT: video poster panel with geometric framing */}
        <div className="relative lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, scale: 0.94, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.3 }}
            className="relative aspect-[4/5] w-full border-2 border-ink bg-ink shadow-hard-lg"
          >
            <HlsVideoBg src={VIDEO_SRC} />

            {/* overlay grid + label */}
            <div className="pointer-events-none absolute inset-0 flex flex-col justify-between p-4">
              <div className="flex items-start justify-between">
                <span className="border-2 border-ink bg-cream px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest">
                  Plant Live · Real-time
                </span>
                <span className="flex h-7 w-7 items-center justify-center border-2 border-ink bg-red">
                  <span className="h-2.5 w-2.5 rounded-full bg-cream" />
                </span>
              </div>
              <div className="flex items-end justify-between">
                <div className="border-2 border-ink bg-yellow px-3 py-2 font-mono text-[11px] font-bold uppercase tracking-widest">
                  OEE 91.4% ▲
                </div>
                <div className="flex gap-1">
                  <span className="h-3 w-3 border-2 border-ink bg-blue" />
                  <span className="h-3 w-3 rounded-full border-2 border-ink bg-red" />
                  <span className="h-3 w-3 border-2 border-ink bg-cream" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Decorative shapes hugging the panel */}
          <HalfCircle
            color="red"
            className="anim-float absolute -bottom-7 -left-7 h-16 w-32"

          />
          <Square
            color="blue"
            className="absolute -right-6 top-10 h-12 w-12 rotate-12"
          />
          <Circle
            color="yellow"
            className="absolute -top-6 left-8 h-10 w-10"
          />
        </div>
      </div>

      {/* Bottom marquee strip */}
      <div className="overflow-hidden border-t-2 border-ink stripes-yellow py-0">
        <div className="flex bg-bg">
          <div className="anim-marquee flex shrink-0 items-center whitespace-nowrap py-2.5">
            {Array.from({ length: 2 }).map((_, r) => (
              <span key={r} className="flex items-center">
                {[
                  "INNOVATION + GROWTH",
                  "INDUSTRIAL AUTOMATION",
                  "$4.2M ARR",
                  "312 PLANTS",
                  "SERIES B 2026",
                  "94% NRR",
                ].map((t) => (
                  <span
                    key={r + t}
                    className="flex items-center font-mono text-sm font-bold uppercase tracking-widest"
                  >
                    <span className="px-5">{t}</span>
                    <span className="h-2.5 w-2.5 rounded-full bg-red" />
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
