import { useEffect, useRef, useState } from "react"
import { ArrowRight, Play, Sparkles } from "lucide-react"
import { metrics } from "@/data"

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const onPlaying = () => setPlaying(true)
    v.addEventListener("playing", onPlaying)
    // best-effort autoplay (muted)
    const p = v.play()
    if (p && typeof p.catch === "function") p.catch(() => {})
    return () => v.removeEventListener("playing", onPlaying)
  }, [])

  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="top" className="relative min-h-screen overflow-hidden">
      {/* animated-gradient fallback (always present; video covers it once playing) */}
      <div
        aria-hidden
        className="absolute inset-0 z-0 transition-opacity duration-700"
        style={{
          opacity: playing ? 0 : 1,
          background:
            "linear-gradient(120deg,#07070b 0%,#0c1410 35%,#0a1418 65%,#07070b 100%)",
        }}
      >
        <div className="absolute inset-0 animate-pulse [background:radial-gradient(600px_400px_at_30%_30%,rgba(173,255,47,0.18),transparent_60%),radial-gradient(600px_400px_at_70%_60%,rgba(52,231,228,0.15),transparent_60%)]" />
      </div>

      {/* background video */}
      <video
        ref={videoRef}
        className="absolute inset-0 z-0 size-full object-cover"
        src="/hero.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden
      />

      {/* dim + tint so neon copy stays legible over any frame */}
      <div className="absolute inset-0 z-[1] bg-bg/55" aria-hidden />
      {/* bottom blur overlay (spec): blur only, no dark gradient */}
      <div
        className="bottom-blur pointer-events-none absolute inset-0 z-[1]"
        aria-hidden
      />
      {/* grid texture */}
      <div className="grid-bg pointer-events-none absolute inset-0 z-[1]" aria-hidden />

      {/* content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-4 pt-28 pb-16 sm:px-6 md:px-10">
        <span
          className="animate-blur-fade-up inline-flex w-fit items-center gap-2 rounded-full liquid-glass px-4 py-1.5 font-mono text-xs text-acid"
          style={{ animationDelay: "120ms" }}
        >
          <Sparkles className="size-3.5" />
          move the cursor — the portal responds
        </span>

        <h1
          className="animate-blur-fade-up mt-6 max-w-4xl font-mono text-[clamp(2.6rem,8vw,6.2rem)] font-extrabold tracking-tighter text-fg text-acid-glow"
          style={{ animationDelay: "220ms" }}
        >
          One portal for
          <br />
          <span className="text-acid caret">every developer</span>
        </h1>

        <p
          className="animate-blur-fade-up mt-6 max-w-xl text-lg leading-relaxed text-muted"
          style={{ animationDelay: "320ms" }}
        >
          Cursor turns your scattered services, docs and golden paths into a
          single interactive home. Search the catalog, scaffold in seconds, and
          ship with the cursor doing the work.
        </p>

        <div
          className="animate-blur-fade-up mt-9 flex flex-wrap items-center gap-3"
          style={{ animationDelay: "420ms" }}
        >
          <button
            type="button"
            data-magnetic
            onClick={() => go("#platform")}
            className="scan group inline-flex items-center gap-2 rounded-full bg-acid px-7 py-3.5 font-mono text-sm font-bold text-bg shadow-[0_0_30px_rgba(173,255,47,0.45)] transition-shadow hover:shadow-[0_0_55px_rgba(173,255,47,0.7)]"
          >
            Explore the platform
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </button>
          <button
            type="button"
            data-cursor="view"
            onClick={() => go("#showcase")}
            className="inline-flex items-center gap-2 rounded-full liquid-glass px-7 py-3.5 font-mono text-sm font-semibold text-fg"
          >
            <Play className="size-4 fill-acid text-acid" />
            See it live
          </button>
        </div>

        {/* metric strip */}
        <dl
          className="animate-blur-fade-up mt-16 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line liquid-glass sm:grid-cols-4"
          style={{ animationDelay: "560ms" }}
        >
          {metrics.map((m) => (
            <div key={m.label} className="px-5 py-5">
              <dt className="font-mono text-2xl font-extrabold text-acid">
                {m.value}
              </dt>
              <dd className="mt-1 font-mono text-[11px] uppercase tracking-widest text-faint">
                {m.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
