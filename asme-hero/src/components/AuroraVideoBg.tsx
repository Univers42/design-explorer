import { useEffect, useRef, useState } from "react"

type Props = {
  src: string
}

/**
 * Full-screen looping background video with a custom requestAnimationFrame fade
 * system (per spec): 500ms fade-in on load/loop start, 500ms fade-out when
 * 0.55s remain. A fadingOutRef prevents re-triggering. Each new fade cancels the
 * running frame so fades never compete and resume from the current opacity.
 *
 * Behind the video sits the Aurora UI mesh fallback — flowing Northern-Lights
 * gradients that stay visible if the video fails, so the hero is never broken.
 * The video is shifted down 17% (interesting content is in the lower frame).
 */
const FADE_MS = 500
const FADE_OUT_LEAD = 0.55

export function AuroraVideoBg({ src }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const rafRef = useRef<number | null>(null)
  const fadingOutRef = useRef(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const setOpacity = (v: number) => {
      video.style.opacity = String(v)
    }

    const cancelFade = () => {
      if (rafRef.current != null) {
        cancelAnimationFrame(rafRef.current)
        rafRef.current = null
      }
    }

    // Animate opacity from its CURRENT value toward `target` over FADE_MS.
    const fade = (target: number, onDone?: () => void) => {
      cancelFade()
      const start = performance.now()
      const from = parseFloat(video.style.opacity || "0") || 0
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

    const tryPlay = () => {
      const p = video.play()
      if (p && typeof p.catch === "function") p.catch(() => {})
    }

    const onPlaying = () => {
      setReady(true)
      fadingOutRef.current = false
      fade(1)
    }

    const onTimeUpdate = () => {
      if (!video.duration || fadingOutRef.current) return
      const remaining = video.duration - video.currentTime
      if (remaining <= FADE_OUT_LEAD) {
        fadingOutRef.current = true
        fade(0)
      }
    }

    const onEnded = () => {
      setOpacity(0)
      window.setTimeout(() => {
        video.currentTime = 0
        tryPlay()
        fadingOutRef.current = false
        fade(1)
      }, 100)
    }

    video.style.opacity = "0"
    video.src = src
    video.addEventListener("loadedmetadata", tryPlay, { once: true })
    video.addEventListener("playing", onPlaying)
    video.addEventListener("timeupdate", onTimeUpdate)
    video.addEventListener("ended", onEnded)
    tryPlay()

    return () => {
      cancelFade()
      video.removeEventListener("playing", onPlaying)
      video.removeEventListener("timeupdate", onTimeUpdate)
      video.removeEventListener("ended", onEnded)
    }
  }, [src])

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Aurora UI mesh fallback (always present, behind the video) */}
      <div className="absolute inset-0 bg-[#05010f]" />
      <div className="aurora-mesh" aria-hidden="true" />
      <div className="aurora-ribbon aurora-ribbon-1" aria-hidden="true" />
      <div className="aurora-ribbon aurora-ribbon-2" aria-hidden="true" />
      <div className="aurora-ribbon aurora-ribbon-3" aria-hidden="true" />

      <video
        ref={videoRef}
        muted
        loop={false}
        playsInline
        autoPlay
        crossOrigin="anonymous"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full translate-y-[17%] object-cover mix-blend-screen"
        style={{ opacity: 0 }}
        data-ready={ready}
      />
      {/* Color-grade the video into the aurora palette */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-aurora-violet/25 via-transparent to-aurora-cyan/20 mix-blend-overlay" />
    </div>
  )
}
