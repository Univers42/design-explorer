import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/**
 * Full-bleed looping hero background video (per spec: autoplay, muted,
 * playsInline, object-cover, loop). A warm animated earth-tone gradient sits
 * underneath and is only covered once the video actually fires `playing`, so we
 * never show a broken / black player.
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
      {/* Warm earth-tone animated gradient fallback (always rendered). */}
      <div
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
        style={{
          background:
            "radial-gradient(120% 120% at 18% 12%, #e9dcc1 0%, #d8c7a6 30%, #b9a981 60%, #6f7a45 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="breathe absolute -left-24 top-10 h-72 w-72 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(207,155,78,0.55) 0%, rgba(207,155,78,0) 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="sway absolute right-[-6rem] bottom-[-4rem] h-96 w-96 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(111,122,69,0.5) 0%, rgba(111,122,69,0) 70%)",
        }}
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
