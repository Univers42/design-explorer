import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/**
 * FadingVideo — per spec: a looping background <video> with a CUSTOM JS crossfade
 * (no CSS transitions). Loop is implemented manually via `ended`; near the end of
 * each pass we fade to 0, then restart and fade back to 1, so the loop seam is
 * invisible. Until the first frame plays we show an animated gradient fallback so
 * the player is never broken. Restyled with a heavy vintage film-look.
 */

const FADE_MS = 500
const FADE_OUT_LEAD = 0.55

export function FadingVideo({
  src = "/voyage.mp4",
  className,
}: {
  src?: string
  className?: string
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const rafRef = useRef<number>(0)
  const fadingOutRef = useRef(false)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const fadeTo = (target: number, duration = FADE_MS) => {
      cancelAnimationFrame(rafRef.current)
      if (reduce) {
        video.style.opacity = String(target)
        return
      }
      const start = performance.now()
      const from = parseFloat(video.style.opacity || "0")
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration)
        video.style.opacity = String(from + (target - from) * t)
        if (t < 1) rafRef.current = requestAnimationFrame(tick)
      }
      rafRef.current = requestAnimationFrame(tick)
    }

    const onLoaded = () => {
      video.style.opacity = "0"
      const p = video.play()
      if (p && typeof p.catch === "function") p.catch(() => {})
      fadeTo(1)
    }

    const onPlaying = () => setPlaying(true)

    const onTimeUpdate = () => {
      const remaining = video.duration - video.currentTime
      if (!fadingOutRef.current && remaining <= FADE_OUT_LEAD && remaining > 0) {
        fadingOutRef.current = true
        fadeTo(0)
      }
    }

    const onEnded = () => {
      video.style.opacity = "0"
      window.setTimeout(() => {
        video.currentTime = 0
        const p = video.play()
        if (p && typeof p.catch === "function") p.catch(() => {})
        fadingOutRef.current = false
        fadeTo(1)
      }, 100)
    }

    video.addEventListener("loadeddata", onLoaded)
    video.addEventListener("playing", onPlaying)
    video.addEventListener("timeupdate", onTimeUpdate)
    video.addEventListener("ended", onEnded)
    if (video.readyState >= 2) onLoaded()

    return () => {
      cancelAnimationFrame(rafRef.current)
      video.removeEventListener("loadeddata", onLoaded)
      video.removeEventListener("playing", onPlaying)
      video.removeEventListener("timeupdate", onTimeUpdate)
      video.removeEventListener("ended", onEnded)
    }
  }, [])

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      {/* animated gradient fallback — only fully covered once the video is playing */}
      <div
        aria-hidden="true"
        className="light-leak light-leak-anim absolute inset-0"
        style={{
          background:
            "linear-gradient(160deg,#b25a3a 0%,#d4a574 30%,#4a7b7c 70%,#1c150f 115%)",
          opacity: playing ? 0 : 1,
          transition: "opacity 700ms ease",
        }}
      />
      <video
        ref={videoRef}
        src={src}
        autoPlay
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        className="film-look-strong absolute left-1/2 top-1/2 h-[118%] w-[118%] -translate-x-1/2 -translate-y-1/2 object-cover"
        style={{ opacity: 0 }}
      />
    </div>
  )
}
