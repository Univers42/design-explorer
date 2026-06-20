import { useRef, useState } from "react"
import { Star, ArrowRight, Play } from "lucide-react"

function scrollTo(href: string) {
  const el = document.querySelector(href)
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
}

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-bau-canvas pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      {/* ---- Bauhaus geometric backdrop ---- */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {/* dot grid */}
        <div className="bau-dots absolute inset-0 opacity-[0.18]" />
        {/* big blue circle top-left */}
        <div className="absolute -left-24 -top-16 size-72 rounded-full border-[3px] border-bau-ink bg-bau-blue sm:size-96" />
        {/* yellow square rotated, right */}
        <div className="anim-spin-slow absolute -right-16 top-40 size-56 border-[3px] border-bau-ink bg-bau-yellow sm:size-72" />
        {/* red triangle bottom-left */}
        <div className="absolute -bottom-10 left-10 size-0 border-b-[120px] border-l-[80px] border-r-[80px] border-b-bau-red border-l-transparent border-r-transparent sm:border-b-[180px] sm:border-l-[120px] sm:border-r-[120px]" />
        {/* half-circle accent */}
        <div className="absolute right-1/4 top-12 h-16 w-32 rounded-b-full border-[3px] border-t-0 border-bau-ink bg-bau-red" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        {/* eyebrow / rating */}
        <div className="anim-rise flex items-center justify-center gap-3">
          <span className="bau-chip">
            <span className="size-2 rounded-full bg-bau-red" />
            Sync AI · v2.0
          </span>
          <span className="hidden items-center gap-1.5 border-[2px] border-bau-ink bg-bau-paper px-3 py-1 font-mono text-xs font-bold sm:inline-flex">
            <Star className="size-3.5 fill-bau-ink" />
            4.9 / 18.3K+ users
          </span>
        </div>

        {/* headline */}
        <h1
          className="anim-rise mx-auto mt-6 max-w-5xl text-center text-[clamp(2.8rem,9vw,7rem)] leading-[0.9]"
          style={{ animationDelay: "0.08s" }}
        >
          <span className="block">Work Smarter.</span>
          <span className="block text-bau-red">Move Faster.</span>
          <span className="mt-1 block">
            <span className="inline-block bg-bau-blue px-3 text-bau-paper">AI</span>{" "}
            Powers You Up
            <span className="text-bau-yellow">.</span>
          </span>
        </h1>

        {/* subhead */}
        <p
          className="anim-rise mx-auto mt-6 max-w-2xl text-center font-body text-base text-bau-ink/75 sm:text-lg"
          style={{ animationDelay: "0.16s" }}
        >
          One intelligent workspace that threads your tools, automations and team
          into a single source of truth. Built like a Bauhaus poster — geometric,
          functional, unmistakable.
        </p>

        {/* CTAs */}
        <div
          className="anim-rise mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
          style={{ animationDelay: "0.24s" }}
        >
          <button
            onClick={() => scrollTo("#cta")}
            className="bau-btn w-full bg-bau-red px-7 py-4 text-base text-bau-paper sm:w-auto"
          >
            Get started free <ArrowRight className="size-5" />
          </button>
          <button
            onClick={() => scrollTo("#showcase")}
            className="bau-btn w-full bg-bau-paper px-7 py-4 text-base sm:w-auto"
          >
            See it in action
          </button>
        </div>

        {/* ---- Video showcase block (framed, Bauhaus) ---- */}
        <div
          className="anim-rise relative mx-auto mt-14 max-w-5xl"
          style={{ animationDelay: "0.32s" }}
        >
          {/* offset yellow backing block */}
          <div className="absolute inset-0 translate-x-4 translate-y-4 border-[3px] border-bau-ink bg-bau-yellow" />
          <div className="relative border-[3px] border-bau-ink bg-bau-ink">
            {/* window chrome bar */}
            <div className="flex items-center justify-between border-b-[3px] border-bau-paper/30 bg-bau-ink px-4 py-2">
              <div className="flex items-center gap-2">
                <span className="size-3 rounded-full bg-bau-red" />
                <span className="size-3 rounded-full bg-bau-yellow" />
                <span className="size-3 rounded-full bg-bau-blue" />
              </div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-bau-paper/60">
                sync.ai / live workspace
              </span>
            </div>

            <div className="relative aspect-video overflow-hidden bg-bau-ink">
              {/* animated gradient fallback (always present, video covers it once loaded) */}
              <div
                className="absolute inset-0"
                aria-hidden="true"
                style={{
                  background:
                    "linear-gradient(120deg, #0b3ec2 0%, #d72323 50%, #f4c61a 100%)",
                  backgroundSize: "200% 200%",
                  animation: "bau-spin 22s linear infinite",
                }}
              />
              <div className="bau-dots absolute inset-0 opacity-20" aria-hidden="true" />

              <video
                ref={videoRef}
                src="/hero.mp4"
                poster=""
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-hidden="true"
                onPlaying={() => setPlaying(true)}
                className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500"
                style={{ opacity: playing ? 1 : 0 }}
              />

              {/* idle play badge until video fires */}
              {!playing && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex size-16 items-center justify-center rounded-full border-[3px] border-bau-paper bg-bau-ink/40 text-bau-paper backdrop-blur-sm">
                    <Play className="size-7 fill-bau-paper" />
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
