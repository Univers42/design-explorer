import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

type Props = {
  src: string
  className?: string
}

const SENSITIVITY = 0.8

/**
 * Full-bleed cinematic video that scrubs forward/backward with horizontal
 * mouse movement (spec behaviour). The video is muted, never autoplays and is
 * driven entirely by currentTime seeks; an onSeeked handler queues the next
 * seek so we never flood the decoder.
 *
 * An animated neon aurora always sits BEHIND the video. The video only fades
 * in once metadata is ready, so if the clip ever fails to load the hero
 * degrades to a tasteful gradient instead of a broken player. On touch /
 * reduced-motion devices the clip auto-plays a gentle loop so there's still
 * motion without a pointer to scrub with.
 */
export function ScrubVideoBg({ src, className }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [ready, setReady] = useState(false)

  const prevX = useRef<number | null>(null)
  const targetTime = useRef(0)
  const seeking = useRef(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const onLoaded = () => {
      targetTime.current = video.currentTime || 0
      setReady(true)
    }
    video.addEventListener("loadedmetadata", onLoaded)

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    const isCoarse = window.matchMedia("(pointer: coarse)").matches

    // No pointer to scrub with (touch) — autoplay a quiet loop instead.
    if (isCoarse && !prefersReduced) {
      video.loop = true
      video.muted = true
      const onCanPlay = () => {
        const p = video.play()
        if (p && typeof p.catch === "function") p.catch(() => {})
      }
      video.addEventListener("canplay", onCanPlay, { once: true })
      return () => {
        video.removeEventListener("loadedmetadata", onLoaded)
        video.removeEventListener("canplay", onCanPlay)
      }
    }

    const applySeek = () => {
      if (seeking.current) return
      const dur = video.duration
      if (!dur || Number.isNaN(dur)) return
      const clamped = Math.max(0, Math.min(dur, targetTime.current))
      if (Math.abs(clamped - video.currentTime) < 0.01) return
      seeking.current = true
      video.currentTime = clamped
    }

    const onSeeked = () => {
      seeking.current = false
      // If the target moved while we were seeking, chase it.
      const dur = video.duration
      if (!dur) return
      const clamped = Math.max(0, Math.min(dur, targetTime.current))
      if (Math.abs(clamped - video.currentTime) > 0.02) applySeek()
    }
    video.addEventListener("seeked", onSeeked)

    const onMove = (e: MouseEvent) => {
      if (prevX.current === null) {
        prevX.current = e.clientX
        return
      }
      const delta = e.clientX - prevX.current
      prevX.current = e.clientX
      const dur = video.duration
      if (!dur || Number.isNaN(dur)) return
      const offset = (delta / window.innerWidth) * SENSITIVITY * dur
      targetTime.current = Math.max(
        0,
        Math.min(dur, targetTime.current + offset)
      )
      applySeek()
    }

    if (!prefersReduced) {
      window.addEventListener("mousemove", onMove, { passive: true })
    }

    return () => {
      video.removeEventListener("loadedmetadata", onLoaded)
      video.removeEventListener("seeked", onSeeked)
      window.removeEventListener("mousemove", onMove)
    }
  }, [src])

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      {/* Animated neon aurora fallback (always present, behind the video) */}
      <div className="absolute inset-0 bg-[#05010f]" />
      <div className="rf-aurora rf-aurora-1 absolute" />
      <div className="rf-aurora rf-aurora-2 absolute" />
      <div className="rf-aurora rf-aurora-3 absolute" />

      <video
        ref={videoRef}
        src={src}
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover transition-opacity duration-1000"
        style={{ objectPosition: "70% center", opacity: ready ? 1 : 0 }}
      />

      {/* CRT scanline atmosphere over everything */}
      <div className="rf-scanlines pointer-events-none absolute inset-0 opacity-40" />
    </div>
  )
}
