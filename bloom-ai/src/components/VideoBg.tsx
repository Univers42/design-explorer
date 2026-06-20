import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/**
 * Full-screen looping muted hero video (spec). An animated pastel
 * clay-gradient fallback shows until the video actually fires `playing`,
 * so a blocked/slow video never reveals a broken player. The video is
 * softened and tinted so it sits inside the claymorphism palette.
 */
export function VideoBg({
  src = "/bloom.mp4",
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
    <div className={cn("absolute inset-0 -z-10 overflow-hidden", className)}>
      {/* animated pastel clay fallback / base wash */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_15%_10%,#efe7fb_0%,#f4f1fa_45%,#fbe9f3_100%)]" />
      <video
        ref={videoRef}
        src={src}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className={cn(
          "h-full w-full object-cover transition-opacity duration-700",
          playing ? "opacity-60" : "opacity-0"
        )}
        style={{ filter: "saturate(1.15) contrast(0.96) brightness(1.06)" }}
      />
      {/* pastel veil so the video lives inside the clay palette */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#f4f1fa]/55 via-[#f4f1fa]/30 to-[#fbe9f3]/65" />
      <div className="absolute inset-0 mix-blend-soft-light bg-[linear-gradient(120deg,rgba(167,139,250,0.4),rgba(244,114,182,0.3))]" />
    </div>
  )
}
