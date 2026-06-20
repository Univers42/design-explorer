import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

type Props = {
  /** Same-origin mp4 path, e.g. "/hero.mp4". */
  src: string
  className?: string
  /** Dim the video so foreground type stays legible. */
  overlayClassName?: string
}

/**
 * Full-bleed muted/looping mp4 background. An animated mesh fallback sits behind
 * the <video> and is only covered once the video actually fires 'playing', so a
 * missing/blocked file degrades to a tasteful animated gradient instead of a
 * broken player.
 */
export function VideoBg({ src, className, overlayClassName }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const tryPlay = () => {
      const p = video.play()
      if (p && typeof p.catch === "function") p.catch(() => {})
    }
    const onPlaying = () => setPlaying(true)

    video.addEventListener("loadeddata", tryPlay, { once: true })
    video.addEventListener("playing", onPlaying)
    tryPlay()

    return () => {
      video.removeEventListener("playing", onPlaying)
    }
  }, [src])

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      {/* Animated mesh fallback, always present, behind the video. */}
      <div className="gn-mesh" aria-hidden />

      <video
        ref={videoRef}
        muted
        loop
        playsInline
        autoPlay
        preload="auto"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover transition-opacity duration-1000"
        style={{ opacity: playing ? 1 : 0 }}
      >
        <source src={src} type="video/mp4" />
      </video>

      {overlayClassName ? (
        <div className={cn("absolute inset-0", overlayClassName)} aria-hidden />
      ) : null}
    </div>
  )
}
