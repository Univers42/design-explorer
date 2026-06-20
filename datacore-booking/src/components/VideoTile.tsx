import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

type Props = {
  className?: string
  /** same-origin mp4 downloaded in the Docker build stage */
  src?: string
}

/**
 * Video that lives INSIDE a bento tile. The animated gradient shows first and
 * stays until the clip actually fires `playing`, so we never flash a broken
 * player (per shared VIDEO rules). Respects prefers-reduced-motion.
 */
export function VideoTile({ className, src = "/hero.mp4" }: Props) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) return
    const onPlaying = () => setPlaying(true)
    v.addEventListener("playing", onPlaying)
    v.play().catch(() => {})
    return () => v.removeEventListener("playing", onPlaying)
  }, [])

  return (
    <div className={cn("relative overflow-hidden", className)}>
      {/* animated gradient fallback (also visible until video plays) */}
      <div
        aria-hidden
        className="absolute inset-0 animate-float"
        style={{
          background:
            "radial-gradient(120% 120% at 20% 10%, rgba(155,107,255,0.65), transparent 55%)," +
            "radial-gradient(120% 120% at 90% 80%, rgba(61,215,176,0.45), transparent 55%)," +
            "linear-gradient(135deg, #2b2344 0%, #1f1733 100%)",
        }}
      />
      <video
        ref={ref}
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
          playing ? "opacity-100" : "opacity-0"
        )}
        src={src}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
      />
      {/* readability scrim for overlaid text */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-[#0e0b16]/85 via-[#0e0b16]/10 to-transparent"
      />
    </div>
  )
}
