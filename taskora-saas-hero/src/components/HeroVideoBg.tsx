import { useRef, useState } from "react"
import { cn } from "@/lib/utils"

/**
 * Full-bleed hero background video (same-origin mp4 downloaded at build).
 * Kept restrained for Swiss minimalism: low opacity, desaturated, sitting
 * UNDER a strict ink overlay so the typographic grid stays dominant.
 * Until the video reports `playing`, an animated monochrome fallback shows —
 * we never reveal a broken player.
 */
export function HeroVideoBg({
  src = "/taskora-hero.mp4",
  className,
}: {
  src?: string
  className?: string
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  return (
    <div className={cn("absolute inset-0 h-full w-full overflow-hidden", className)}>
      {/* Animated monochrome fallback — drifting Swiss grid + soft ink wash */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-ink"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          opacity: playing ? 0 : 1,
          transition: "opacity 600ms ease",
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
        onPlaying={() => setPlaying(true)}
        className="h-full w-full object-cover"
        style={{
          opacity: playing ? 0.5 : 0,
          filter: "grayscale(0.55) contrast(1.05)",
          transition: "opacity 700ms ease",
        }}
      />

      {/* Spec overlay: black/60 -> #0a0a0a fade to bottom + side vignette */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(10,10,10,0.55) 0%, rgba(10,10,10,0.6) 45%, #0a0a0a 100%)",
        }}
      />
    </div>
  )
}
