import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/**
 * Same-origin mp4 background. Only fades the video in once it actually fires
 * `playing`; until then an animated clay-gradient covers it (never a broken
 * player). Respects reduced-motion by not autoplaying decorative video.
 */
export function VideoBg({ src = "/stellar.mp4" }: { src?: string }) {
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
    <div className="absolute inset-0 overflow-hidden">
      {/* animated clay-gradient fallback */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, #c4b5fd 0%, #f0abfc 35%, #93c5fd 70%, #a7f3d0 100%)",
          backgroundSize: "260% 260%",
          animation: "blob 16s ease-in-out infinite",
        }}
      />
      <video
        ref={ref}
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
          playing ? "opacity-100" : "opacity-0"
        )}
        src={src}
        muted
        loop
        playsInline
        autoPlay
        preload="auto"
      />
    </div>
  )
}
