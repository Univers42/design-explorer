import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/**
 * Hero background video (spec's exact clip, hosted same-origin as /hero.mp4).
 * An animated paper-warm gradient sits underneath and is only covered once the
 * video actually fires `playing` — so we never show a broken/black player.
 */
export function HeroVideoBg({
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
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const onPlaying = () => setPlaying(true)
    v.addEventListener("playing", onPlaying)
    if (!reduce) {
      const p = v.play()
      if (p && typeof p.catch === "function") p.catch(() => {})
    }
    return () => v.removeEventListener("playing", onPlaying)
  }, [])

  return (
    <div className={cn("absolute inset-0 h-full w-full overflow-hidden", className)}>
      {/* Animated gradient fallback */}
      <div
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
        style={{
          background:
            "linear-gradient(135deg, #f3f4ed 0%, #e7eefb 35%, #def0fc 60%, #f3f4ed 100%)",
          backgroundSize: "300% 300%",
          animation: "float-soft 9s ease-in-out infinite",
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
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
          playing ? "opacity-100" : "opacity-0"
        )}
      />
      {/* slight tint per spec */}
      <div aria-hidden="true" className="absolute inset-0 bg-white/5" />
    </div>
  )
}
