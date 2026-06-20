import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

type Props = {
  src: string
  className?: string
}

/**
 * Full-bleed mp4 video background (self-hosted, same-origin).
 * The video fades in only once it's actually playing; until then the
 * animated vaporwave gradient fallback stays visible — so the hero never
 * shows a black/broken player.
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
    return () => {
      video.removeEventListener("playing", onPlaying)
    }
  }, [src])

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      {/* Vaporwave gradient fallback (always behind the video) */}
      <div className="absolute inset-0 bg-[#0a0014]" />
      <div className="vapor-aurora vapor-aurora-1" />
      <div className="vapor-aurora vapor-aurora-2" />
      <video
        ref={videoRef}
        src={src}
        muted
        loop
        playsInline
        autoPlay
        preload="auto"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover transition-opacity duration-1000"
        style={{ opacity: playing ? 1 : 0 }}
      />
    </div>
  )
}
