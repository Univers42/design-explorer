import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

type Props = {
  src: string
  className?: string
}

/**
 * Full-bleed MP4 video background. The video is downloaded same-origin at
 * build time (see Dockerfile) so the player never points at a third party.
 * It fades in only once it's actually playing; until then (and if it ever
 * fails) the animated aurora gradient beneath stays visible — so the hero
 * never shows a broken player.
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
    video.addEventListener("loadedmetadata", tryPlay, { once: true })
    const onPlaying = () => setPlaying(true)
    video.addEventListener("playing", onPlaying)
    tryPlay()
    return () => {
      video.removeEventListener("playing", onPlaying)
    }
  }, [src])

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      {/* Animated gradient fallback — always present, behind the video */}
      <div className="absolute inset-0 bg-[#070a12]" />
      <div className="aurora aurora-1" />
      <div className="aurora aurora-2" />
      <div className="aurora aurora-3" />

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
    </div>
  )
}
