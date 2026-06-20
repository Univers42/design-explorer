import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/**
 * Hero background video with the spec's custom JS-controlled fade loop:
 *  - starts at opacity 0
 *  - 0.5s fade-in at the start, 0.5s fade-out at the end (rAF driven)
 *  - on `ended`, opacity resets to 0, waits 100ms, replays from 0
 * If the video can't load/play, we never show a broken player — an animated
 * conversion-orange gradient stays underneath and the video only reveals once
 * it actually fires `playing`.
 */
const FADE_MS = 500

export function HeroVideoBg({
  src,
  className,
}: {
  src: string
  className?: string
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [opacity, setOpacity] = useState(0)
  const [active, setActive] = useState(false) // true once it's really playing

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) return

    let raf = 0
    let timer = 0

    const tick = () => {
      raf = requestAnimationFrame(tick)
      const dur = video.duration
      if (!dur || Number.isNaN(dur)) return
      const t = video.currentTime
      let o = 1
      if (t < FADE_MS / 1000) {
        o = t / (FADE_MS / 1000)
      } else if (t > dur - FADE_MS / 1000) {
        o = Math.max(0, (dur - t) / (FADE_MS / 1000))
      }
      setOpacity(o)
    }

    const onPlaying = () => {
      setActive(true)
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(tick)
    }

    const onEnded = () => {
      cancelAnimationFrame(raf)
      setOpacity(0)
      timer = window.setTimeout(() => {
        video.currentTime = 0
        const p = video.play()
        if (p && typeof p.catch === "function") p.catch(() => {})
      }, 100)
    }

    video.addEventListener("playing", onPlaying)
    video.addEventListener("ended", onEnded)
    const p = video.play()
    if (p && typeof p.catch === "function") p.catch(() => {})

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(timer)
      video.removeEventListener("playing", onPlaying)
      video.removeEventListener("ended", onEnded)
    }
  }, [])

  return (
    <div className={cn("absolute inset-0 h-full w-full overflow-hidden", className)}>
      {/* Animated gradient fallback — always present underneath the video */}
      <div className="absolute inset-0">
        <div className="absolute -left-1/4 top-0 h-[60vh] w-[60vw] rounded-full bg-[#ea580c]/30 blur-[120px] animate-blob" />
        <div className="absolute right-0 top-1/4 h-[55vh] w-[50vw] rounded-full bg-[#2563eb]/30 blur-[120px] animate-blob [animation-delay:-4s]" />
        <div className="absolute bottom-0 left-1/3 h-[50vh] w-[45vw] rounded-full bg-[#7c3aed]/25 blur-[120px] animate-blob [animation-delay:-8s]" />
      </div>
      <video
        ref={videoRef}
        src={src}
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ opacity: active ? opacity : 0, transition: "opacity 120ms linear" }}
      />
    </div>
  )
}
