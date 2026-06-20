import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

type Props = {
  src: string
  className?: string
}

/**
 * Full-bleed mp4 background, served same-origin (downloaded in the Docker
 * build). It fades in only once it is actually playing; until then the
 * animated machine-room gradient + perspective floor grid beneath stays
 * visible, so the hero never shows a broken player.
 */
export function VideoBg({ src, className }: Props) {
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
    video.addEventListener("playing", onPlaying)
    video.addEventListener("loadedmetadata", tryPlay, { once: true })
    tryPlay()
    return () => video.removeEventListener("playing", onPlaying)
  }, [src])

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      {/* animated fallback environment (always present, behind the video) */}
      <div className="absolute inset-0 bg-navy-900" />
      <div className="aurora aurora-steel" />
      <div className="aurora aurora-gold" />
      <div className="floor-grid" aria-hidden="true" />

      <video
        ref={videoRef}
        muted
        loop
        playsInline
        autoPlay
        preload="auto"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms]"
        style={{ opacity: playing ? 0.42 : 0, mixBlendMode: "screen" }}
      >
        <source src={src} type="video/mp4" />
      </video>

      {/* readability + depth scrim */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-900/40 via-navy-900/55 to-navy-950/95" />
      <div className="absolute inset-0 bg-[radial-gradient(900px_500px_at_30%_30%,transparent,rgba(0,8,15,0.7))]" />
    </div>
  )
}
