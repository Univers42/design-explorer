import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/**
 * Looping muted hero video (per spec: autoplay, loop, muted, inline,
 * object-fit cover, object-position bottom). Until the video fires `playing`
 * we show an animated soft-gradient fallback so a broken/blocked player never
 * shows. Respects prefers-reduced-motion (no autoplay attempt).
 */
export function VideoBg({
  src = "/vitara.mp4",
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
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) return
    const onPlaying = () => setPlaying(true)
    v.addEventListener("playing", onPlaying)
    const p = v.play()
    if (p && typeof p.catch === "function") p.catch(() => {})
    return () => v.removeEventListener("playing", onPlaying)
  }, [])

  return (
    <div className={cn("absolute inset-0 h-full w-full overflow-hidden", className)}>
      {/* Animated soft-gradient fallback (visible until video plays) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 h-full w-full transition-opacity duration-700"
        style={{
          opacity: playing ? 0 : 1,
          background:
            "linear-gradient(135deg, #d7e6f7 0%, #d3eee2 38%, #e2ddf7 70%, #f6dbe5 100%)",
          backgroundSize: "220% 220%",
          animation: "softpan 16s ease-in-out infinite",
        }}
      />
      <video
        ref={videoRef}
        src={src}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className="h-full w-full object-cover transition-opacity duration-700"
        style={{ objectPosition: "bottom", opacity: playing ? 1 : 0 }}
      />
      <style>{`@keyframes softpan{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}`}</style>
    </div>
  )
}
