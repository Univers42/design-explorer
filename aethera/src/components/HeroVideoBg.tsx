import { useEffect, useRef, useState } from "react"

/**
 * Cinematic looping video background (spec).
 * Custom fade-in / fade-out loop via requestAnimationFrame:
 *   - fade IN over 0.5s at the start (opacity 0 -> 1)
 *   - fade OUT over 0.5s before the end (opacity 1 -> 0)
 *   - on `ended`: opacity 0, wait 100ms, reset currentTime = 0, play() again
 * Until the clip is actually playing we show an animated amber gradient so the
 * player is never visibly broken (shared-conventions rule).
 */
export function HeroVideoBg() {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [ready, setReady] = useState(false)
  const [opacity, setOpacity] = useState(0)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const FADE = 0.5 // seconds
    let raf = 0

    const tick = () => {
      const { currentTime, duration } = video
      if (duration && !Number.isNaN(duration)) {
        let o = 1
        if (currentTime < FADE) {
          o = currentTime / FADE
        } else if (currentTime > duration - FADE) {
          o = Math.max(0, (duration - currentTime) / FADE)
        }
        setOpacity(o)
      }
      raf = requestAnimationFrame(tick)
    }

    const onPlaying = () => {
      setReady(true)
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(tick)
    }
    const onEnded = () => {
      setOpacity(0)
      window.setTimeout(() => {
        video.currentTime = 0
        void video.play().catch(() => {})
      }, 100)
    }

    video.addEventListener("playing", onPlaying)
    video.addEventListener("ended", onEnded)
    void video.play().catch(() => {})

    return () => {
      cancelAnimationFrame(raf)
      video.removeEventListener("playing", onPlaying)
      video.removeEventListener("ended", onEnded)
    }
  }, [])

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Animated gradient fallback — always present, video fades over it */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 0%, #2a1a0d 0%, #161310 45%, #0a0807 100%)",
        }}
      />
      <div
        aria-hidden
        className="animate-drift absolute -inset-[20%] opacity-70"
        style={{
          background:
            "radial-gradient(40% 40% at 30% 35%, rgba(184,116,58,0.45) 0%, rgba(184,116,58,0) 70%)",
        }}
      />
      <div
        aria-hidden
        className="animate-drift-rev absolute -inset-[20%] opacity-60"
        style={{
          background:
            "radial-gradient(45% 45% at 70% 65%, rgba(120,82,52,0.45) 0%, rgba(120,82,52,0) 70%)",
        }}
      />

      {/* The cinematic clip, manually faded */}
      <video
        ref={videoRef}
        muted
        playsInline
        autoPlay
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover transition-opacity"
        style={{ opacity: ready ? opacity : 0 }}
        src="/aethera.mp4"
      />
    </div>
  )
}
