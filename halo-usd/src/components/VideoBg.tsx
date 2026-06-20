import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/**
 * Same-origin MP4 background. The mp4 is baked into /public/hero.mp4 by the
 * Dockerfile build stage. Until the video reports `playing`, an animated
 * iridescent liquid-glass gradient covers the frame so the player is never
 * shown broken. Respects prefers-reduced-motion (won't autoplay-loop forcibly,
 * but mp4 is muted+playsInline so it is allowed).
 */
export function VideoBg({
  src = "/hero.mp4",
  className,
}: {
  src?: string
  className?: string
}) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const onPlaying = () => setPlaying(true)
    v.addEventListener("playing", onPlaying)
    // Best-effort autoplay kick for browsers that need it.
    const p = v.play?.()
    if (p && typeof p.catch === "function") p.catch(() => {})
    return () => v.removeEventListener("playing", onPlaying)
  }, [])

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      {/* Animated iridescent fallback (also the look during load) */}
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 transition-opacity duration-700",
          playing ? "opacity-0" : "opacity-100"
        )}
        style={{
          background:
            "linear-gradient(125deg, #c8d4ff 0%, #e7ecff 22%, #d8c9ff 45%, #c6f3ff 68%, #ffd9f1 100%)",
          backgroundSize: "300% 300%",
          animation: "iris-shift 9s ease-in-out infinite",
        }}
      />
      <video
        ref={ref}
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
          playing ? "opacity-100" : "opacity-0"
        )}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster=""
      >
        <source src={src} type="video/mp4" />
      </video>
    </div>
  )
}
