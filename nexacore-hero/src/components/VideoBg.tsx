import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

type Props = {
  src: string
  className?: string
}

/**
 * Full-bleed mp4 background. The video fades in only once it is actually
 * playing; until then (or if it fails to load) the animated brushed-metal
 * gradient beneath stays visible — so the hero never shows a broken player.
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
    video.addEventListener("loadeddata", tryPlay, { once: true })
    tryPlay()
    return () => video.removeEventListener("playing", onPlaying)
  }, [src])

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      {/* Animated gradient fallback (always present, behind the video). */}
      <div className="absolute inset-0 bg-[#161812]" />
      <div className="nc-aurora nc-aurora-1 absolute" />
      <div className="nc-aurora nc-aurora-2 absolute" />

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
