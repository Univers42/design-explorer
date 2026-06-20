import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/**
 * Full-bleed MP4 background, served same-origin (downloaded in the Docker build
 * stage). The video fades in only once it's actually playing, so the animated
 * kinetic backdrop beneath it stays visible if the file ever fails to load —
 * the section never shows a broken/black player.
 */
export function VideoBg({ src, className }: { src: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const onPlaying = () => setPlaying(true)
    v.addEventListener("playing", onPlaying)
    const p = v.play()
    if (p && typeof p.catch === "function") p.catch(() => {})
    return () => v.removeEventListener("playing", onPlaying)
  }, [src])

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      {/* kinetic fallback (always present, behind the video) */}
      <div className="absolute inset-0 bg-background" />
      <div className="fx-aurora fx-aurora-1" />
      <div className="fx-aurora fx-aurora-2" />
      <video
        ref={ref}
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
