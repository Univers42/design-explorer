import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/**
 * VideoBackground — custom requestAnimationFrame fade system (NO CSS transitions).
 *
 * Per spec:
 *  - 250ms RAF fade-in on load / loop start
 *  - 250ms fade-out when 0.55s remain before the end
 *  - fadingOutRef prevents re-triggering the fade-out from repeated timeupdate events
 *  - on `ended`: opacity 0 -> 100ms delay -> currentTime 0 -> play -> fade back in
 *  - each new fade cancels running frames so animations never compete
 *  - fades resume from the current opacity (no snapping)
 *
 * If the video can't load/play, an animated vibrant gradient stays visible
 * underneath (we never show a broken player).
 */

const FADE_MS = 250
const TAIL_S = 0.55

export function VideoBackground({
  src = "/hero.mp4",
  className,
}: {
  src?: string
  className?: string
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const rafRef = useRef<number | null>(null)
  const fadingOutRef = useRef(false)
  const opacityRef = useRef(0)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const setOpacity = (v: number) => {
      opacityRef.current = v
      video.style.opacity = String(v)
    }

    const cancelFade = () => {
      if (rafRef.current != null) {
        cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
    }

    // Animate from the CURRENT opacity to `target` over FADE_MS (no snapping).
    const fadeTo = (target: number, onDone?: () => void) => {
      cancelFade()
      const from = opacityRef.current
      const start = performance.now()
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / FADE_MS)
        setOpacity(from + (target - from) * t)
        if (t < 1) {
          rafRef.current = requestAnimationFrame(step)
        } else {
          rafRef.current = null
          onDone?.()
        }
      }
      rafRef.current = requestAnimationFrame(step)
    }

    const onPlaying = () => {
      setPlaying(true)
      if (reduce) {
        setOpacity(1)
        return
      }
      fadingOutRef.current = false
      fadeTo(1)
    }

    const onTimeUpdate = () => {
      if (reduce || fadingOutRef.current) return
      const remaining = video.duration - video.currentTime
      if (Number.isFinite(remaining) && remaining <= TAIL_S) {
        fadingOutRef.current = true
        fadeTo(0)
      }
    }

    const onEnded = () => {
      cancelFade()
      setOpacity(0)
      window.setTimeout(() => {
        try {
          video.currentTime = 0
          const p = video.play()
          if (p && typeof p.catch === "function") p.catch(() => {})
        } catch {
          /* ignore */
        }
        fadingOutRef.current = false
        if (!reduce) fadeTo(1)
        else setOpacity(1)
      }, 100)
    }

    video.addEventListener("playing", onPlaying)
    video.addEventListener("timeupdate", onTimeUpdate)
    video.addEventListener("ended", onEnded)

    const p = video.play()
    if (p && typeof p.catch === "function") p.catch(() => {})

    return () => {
      cancelFade()
      video.removeEventListener("playing", onPlaying)
      video.removeEventListener("timeupdate", onTimeUpdate)
      video.removeEventListener("ended", onEnded)
    }
  }, [])

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)} aria-hidden="true">
      {/* Vibrant animated fallback — always present beneath the video */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(120deg,#bf00ff 0%,#ff1493 28%,#ffaa00 55%,#39ff14 80%,#00ffff 100%)",
          backgroundSize: "300% 300%",
          animation: "hue-cycle 16s linear infinite",
        }}
      />
      <video
        ref={videoRef}
        src={src}
        muted
        playsInline
        autoPlay
        preload="auto"
        className="absolute left-1/2 top-0 -translate-x-1/2"
        style={{
          width: "115%",
          height: "115%",
          objectFit: "cover",
          objectPosition: "top",
          opacity: 0,
          display: playing ? "block" : "block",
        }}
      />
    </div>
  )
}
