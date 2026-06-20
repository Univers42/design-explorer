import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/**
 * Full-bleed cinematic background video.
 * Shows a warm, earthy animated gradient until the video actually fires
 * 'playing' — so a slow/blocked load never reveals a broken player.
 * Respects prefers-reduced-motion (keeps the gradient, skips the video).
 */
export function VideoBg({
  src = "/voyage.mp4",
  className,
}: {
  src?: string
  className?: string
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) return
    const v = videoRef.current
    if (!v) return
    const onPlaying = () => setPlaying(true)
    v.addEventListener("playing", onPlaying)
    const p = v.play()
    if (p && typeof p.catch === "function") p.catch(() => {})
    return () => v.removeEventListener("playing", onPlaying)
  }, [])

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)} aria-hidden="true">
      {/* Earthy gradient fallback + always-on warm wash over the clip */}
      <div
        className="absolute inset-0 breathe"
        style={{
          background:
            "radial-gradient(120% 90% at 70% 20%, #c67b5c 0%, #a85f43 38%, #6b4a35 70%, #3a2c20 100%)",
        }}
      />
      <video
        ref={videoRef}
        src={src}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition-opacity duration-1000",
          playing ? "opacity-100" : "opacity-0"
        )}
        style={{ filter: "saturate(0.82) sepia(0.18) brightness(0.96)" }}
      />
      {/* Warm tint so the cool footage reads as "Nature Distilled" */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(58,44,32,0.18) 0%, rgba(198,123,92,0.20) 45%, rgba(58,44,32,0.55) 100%)",
        }}
      />
      <div className="absolute inset-0 mix-blend-multiply bg-[#c67b5c]/15" />
    </div>
  )
}
