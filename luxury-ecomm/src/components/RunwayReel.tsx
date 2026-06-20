import { useEffect, useRef, useState } from "react"
import { Pause, Play } from "lucide-react"
import { cn } from "@/lib/utils"

const SLIDES = ["/runway-1.mp4", "/runway-2.mp4", "/runway-3.mp4"]
const INTERVAL = 5000

/**
 * RunwayReel — the hero's right plate. Three same-origin runway clips that
 * auto-advance every 5s with a soft cross-fade. An animated rouge/ink gradient
 * sits underneath so the plate is never broken if a clip fails to load; it is
 * only hidden once a video reports it is actually playing.
 */
export function RunwayReel() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [playing, setPlaying] = useState(false)
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([])

  // Auto-advance
  useEffect(() => {
    if (paused) return
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % SLIDES.length)
    }, INTERVAL)
    return () => window.clearInterval(id)
  }, [paused])

  // Keep playback in sync with active/paused state
  useEffect(() => {
    videoRefs.current.forEach((v, i) => {
      if (!v) return
      if (i === active && !paused) {
        const p = v.play()
        if (p && typeof p.catch === "function") p.catch(() => {})
      } else {
        v.pause()
      }
    })
  }, [active, paused])

  return (
    <div className="relative h-full w-full overflow-hidden bg-ink">
      {/* Animated fallback — covered once a clip plays */}
      <div
        className={cn(
          "absolute inset-0 runway-fallback transition-opacity duration-700",
          playing ? "opacity-0" : "opacity-100"
        )}
        aria-hidden
      />

      {SLIDES.map((src, i) => (
        <video
          key={src}
          ref={(el) => {
            videoRefs.current[i] = el
          }}
          src={src}
          autoPlay={i === 0}
          loop
          muted
          playsInline
          preload="auto"
          onPlaying={() => setPlaying(true)}
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
            i === active ? "opacity-100" : "opacity-0"
          )}
        />
      ))}

      {/* Editorial darkening + caption */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(20,17,14,0.6) 0%, rgba(20,17,14,0.05) 38%, rgba(20,17,14,0.18) 100%)",
        }}
        aria-hidden
      />

      <figcaption className="absolute left-5 top-5 z-10 max-w-[60%]">
        <span className="eyebrow text-white/80">Backstage / Look {active + 1}</span>
      </figcaption>

      {/* Controls */}
      <div className="absolute bottom-5 right-5 z-20 flex items-center gap-3">
        <div className="flex items-center gap-1.5">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show runway look ${i + 1}`}
              aria-current={i === active}
              className={cn(
                "h-1.5 cursor-pointer rounded-none transition-all",
                i === active ? "w-6 bg-white" : "w-3 bg-white/45 hover:bg-white/70"
              )}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play runway reel" : "Pause runway reel"}
          className="flex size-8 cursor-pointer items-center justify-center border border-white/55 text-white transition-colors hover:bg-white hover:text-ink"
        >
          {paused ? <Play size={13} /> : <Pause size={13} />}
        </button>
      </div>
    </div>
  )
}
