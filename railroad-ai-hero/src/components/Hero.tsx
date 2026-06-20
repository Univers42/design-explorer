import { motion } from "motion/react"
import { ArrowUpRight, Play, Sparkles } from "lucide-react"
import { useState } from "react"
import { BlurText } from "./BlurText"
import { ProductPreview3D } from "./ProductPreview3D"

export function Hero() {
  const [muted, setMuted] = useState(true)

  return (
    <section
      id="preview"
      className="relative mx-auto flex max-w-6xl flex-col items-center px-4 pb-20 pt-32 sm:px-6 lg:px-10 lg:pt-40"
    >
      {/* badge */}
      <motion.div
        initial={{ filter: "blur(10px)", opacity: 0, y: 20 }}
        animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-7 inline-flex items-center gap-2 rounded-full bg-white/70 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-ink-soft shadow-[0_8px_20px_-12px_rgba(20,28,45,0.5)] backdrop-blur"
      >
        <Sparkles className="size-3.5 text-hotspot" />
        10K+ rail operators already onboard
      </motion.div>

      {/* heading */}
      <h1 className="max-w-3xl text-center font-display text-5xl font-bold leading-[0.92] tracking-tight text-ink sm:text-6xl lg:text-[5rem]">
        <BlurText text="Spin the future of autonomous rail" delayStep={0.1} />
      </h1>

      {/* subheading */}
      <motion.p
        initial={{ filter: "blur(10px)", opacity: 0, y: 20 }}
        animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="mt-6 max-w-2xl text-center font-display text-lg leading-snug tracking-tight text-ink-soft sm:text-xl"
      >
        Railroad.ai puts the entire control unit in your hands. Drag to spin it,
        zoom into every sensor, switch finishes, and explore the hardware that
        keeps trains running themselves — all before you ever ship one.
      </motion.p>

      {/* CTA row */}
      <motion.div
        initial={{ filter: "blur(10px)", opacity: 0, y: 20 }}
        animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.1 }}
        className="mt-8 flex flex-wrap items-center justify-center gap-3"
      >
        <a
          href="#configure"
          onClick={(e) => {
            e.preventDefault()
            document.querySelector("#configure")?.scrollIntoView({ behavior: "smooth" })
          }}
          className="flex cursor-pointer items-center gap-1.5 rounded-full bg-ink px-6 py-3 font-display font-semibold text-white shadow-[0_14px_30px_-10px_rgba(20,28,45,0.7)] transition-transform hover:scale-[1.03] active:scale-95"
        >
          Request a unit <ArrowUpRight className="size-4" />
        </a>
        <a
          href="#features"
          onClick={(e) => {
            e.preventDefault()
            document.querySelector("#features")?.scrollIntoView({ behavior: "smooth" })
          }}
          className="flex cursor-pointer items-center gap-2 rounded-full bg-canvas px-6 py-3 font-display font-semibold text-ink shadow-[5px_5px_12px_#c9ccd2,-5px_-5px_12px_#ffffff] transition-all hover:text-hotspot active:shadow-[inset_3px_3px_8px_#c9ccd2,inset_-3px_-3px_8px_#ffffff]"
        >
          <Play className="size-4" /> Watch the run
        </a>
      </motion.div>

      {/* the showpiece: 3D preview + ambient field footage */}
      <div className="mt-14 grid w-full gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <ProductPreview3D />
        </motion.div>

        {/* ambient field-footage panel (keeps the spec's video technique) */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
          className="preview-card relative flex flex-col overflow-hidden p-5"
        >
          <div className="mb-3 flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft">
              Live field footage
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-canvas px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-ink-soft">
              <span className="size-1.5 animate-pulse rounded-full bg-red-500" />
              REC
            </span>
          </div>

          <div className="relative flex-1 overflow-hidden rounded-2xl bg-ink">
            <video
              className="h-full min-h-[260px] w-full object-cover"
              src="/field.mp4"
              autoPlay
              loop
              muted={muted}
              playsInline
              preload="auto"
              poster=""
            />
            {/* subtle overlay per spec */}
            <div className="pointer-events-none absolute inset-0 bg-black/5" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              className="absolute bottom-3 right-3 cursor-pointer rounded-full bg-white/85 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-ink backdrop-blur transition-colors hover:bg-white"
            >
              {muted ? "Unmute" : "Mute"}
            </button>
            <div className="absolute left-3 top-3 rounded-lg bg-white/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-ink backdrop-blur">
              Corridor 7 · 142 km/h
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 text-center">
            {[
              ["Sensors", "24"],
              ["Coverage", "240°"],
              ["Range", "200m"],
            ].map(([k, v]) => (
              <div
                key={k}
                className="rounded-xl bg-canvas px-2 py-2.5 shadow-[inset_2px_2px_5px_#d2d5da,inset_-2px_-2px_5px_#ffffff]"
              >
                <p className="font-display text-lg font-bold text-ink">{v}</p>
                <p className="font-mono text-[9px] uppercase tracking-widest text-ink-soft">
                  {k}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* trusted strip */}
      <div className="mt-14 flex w-full flex-wrap items-center justify-center gap-x-10 gap-y-3 opacity-60">
        <span className="font-mono text-[11px] uppercase tracking-widest text-ink-soft">
          Deployed with
        </span>
        {["NorthRail", "Velocita", "TransAlp", "MetroGrid", "Iron Spine"].map(
          (n) => (
            <span key={n} className="font-display text-base font-bold text-ink">
              {n}
            </span>
          )
        )}
      </div>
    </section>
  )
}
