import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/**
 * Hero background video (per spec): autoPlay, muted, loop, playsInline.
 * Shows an animated dimensional-gradient fallback until the video fires
 * `playing`, so a broken/blocked player is never visible.
 */
export function VideoBg({
  src = "/hero.mp4",
  className,
}: {
  src?: string
  className?: string
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const onPlaying = () => setPlaying(true)
    v.addEventListener("playing", onPlaying)
    const p = v.play()
    if (p && typeof p.catch === "function") p.catch(() => {})
    return () => v.removeEventListener("playing", onPlaying)
  }, [])

  return (
    <div className={cn("absolute inset-0 h-full w-full overflow-hidden", className)}>
      {/* animated gradient fallback layer (far plane) */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 animate-drift bg-[linear-gradient(120deg,#081226_0%,#0d2350_35%,#123a7a_60%,#0a1832_100%)] transition-opacity duration-700",
          playing ? "opacity-0" : "opacity-100"
        )}
      />
      <video
        ref={videoRef}
        src={src}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
          playing ? "opacity-100" : "opacity-0"
        )}
      />
    </div>
  )
}
