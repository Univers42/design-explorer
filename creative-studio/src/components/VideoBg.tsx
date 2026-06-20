import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/**
 * Full-screen looping muted background video (per spec). Until the video
 * fires `playing`, an animated deep-purple gradient covers the frame so the
 * player is never seen broken. Falls back to the gradient forever if the
 * source 404s or autoplay is blocked.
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
    const p = v.play()
    if (p && typeof p.catch === "function") p.catch(() => {})
    return () => v.removeEventListener("playing", onPlaying)
  }, [])

  return (
    <div className={cn("absolute inset-0 h-full w-full overflow-hidden", className)}>
      {/* Animated gradient fallback / underlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 20% 10%, #2a0e57 0%, #0a0a0f 55%), radial-gradient(100% 90% at 90% 90%, #5e0ed7 0%, transparent 60%)",
          opacity: playing ? 0 : 1,
          transition: "opacity 900ms ease",
        }}
      />
      <video
        ref={ref}
        src={src}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ opacity: playing ? 1 : 0, transition: "opacity 900ms ease" }}
      />
    </div>
  )
}
