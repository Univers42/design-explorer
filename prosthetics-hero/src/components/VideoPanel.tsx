import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/**
 * Ambient hero video shown inside a dashboard "live feed" panel.
 * Same-origin /limb.mp4 (downloaded in the Docker build). Until the video
 * fires `playing`, an animated blue-grid gradient fallback covers the slot so
 * the player is never shown broken.
 */
export function VideoPanel({ className }: { className?: string }) {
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
    <div className={cn("relative overflow-hidden", className)}>
      {/* animated fallback */}
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 grid-bg-fine transition-opacity duration-700",
          playing ? "opacity-0" : "opacity-100"
        )}
        style={{
          background:
            "radial-gradient(120% 120% at 70% 20%, rgba(25,118,210,0.34), transparent 55%), radial-gradient(120% 120% at 20% 90%, rgba(22,163,74,0.22), transparent 50%), #0f1722",
          backgroundSize: "auto, auto, 11px 11px",
        }}
      />
      <video
        ref={ref}
        src="/limb.mp4"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden
        className={cn(
          "h-full w-full object-cover transition-opacity duration-700",
          playing ? "opacity-100" : "opacity-0"
        )}
      />
      {/* scanline + tint to keep it reading as a data feed */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(transparent 50%, rgba(15,23,34,0.10) 50%), linear-gradient(0deg, rgba(15,23,34,0.45), transparent 55%)",
          backgroundSize: "100% 3px, 100% 100%",
          mixBlendMode: "normal",
        }}
      />
    </div>
  )
}
