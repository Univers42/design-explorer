import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

type Props = {
  src: string
  className?: string
  overlayClassName?: string
}

/**
 * Full-bleed MP4 background. Served same-origin (downloaded at Docker build).
 * The video fades in only once it's actually playing; until then (or if it
 * never loads) the animated aurora gradient beneath stays visible — so the
 * hero never shows a broken player.
 */
export function HeroVideoBg({ src, className, overlayClassName }: Props) {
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

    video.addEventListener("loadeddata", tryPlay)
    video.addEventListener("playing", onPlaying)
    tryPlay()

    return () => {
      video.removeEventListener("loadeddata", tryPlay)
      video.removeEventListener("playing", onPlaying)
    }
  }, [src])

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      {/* Animated aurora fallback (always behind the video). */}
      <div className="absolute inset-0 bg-[#05070d]" />
      <div className="lx-aurora lx-aurora-1 absolute" />
      <div className="lx-aurora lx-aurora-2 absolute" />
      <div className="lx-aurora lx-aurora-3 absolute" />

      <video
        ref={videoRef}
        muted
        loop
        playsInline
        autoPlay
        preload="auto"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms]"
        style={{ opacity: playing ? 1 : 0 }}
      >
        <source src={src} type="video/mp4" />
      </video>

      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-[#05070d]",
          overlayClassName
        )}
      />
      <div className="grain absolute inset-0" />
    </div>
  )
}
