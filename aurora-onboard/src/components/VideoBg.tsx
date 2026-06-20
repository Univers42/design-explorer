import { useRef, useState } from "react"
import { cn } from "@/lib/utils"

/**
 * Same-origin mp4 hero background (downloaded into /public at build time).
 * An animated Y2K gradient sits underneath and is revealed if the video
 * never reaches the 'playing' state, so the surface is never broken/black.
 */
export function VideoBg({ className }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  return (
    <div className={cn("absolute inset-0", className)} aria-hidden>
      {/* animated gradient fallback */}
      <div
        className={cn(
          "absolute inset-0 transition-opacity duration-700",
          playing ? "opacity-0" : "opacity-100"
        )}
        style={{
          background:
            "linear-gradient(135deg,#ff4ecd 0%,#9d4bff 35%,#00f0ff 70%,#5cffd6 100%)",
          backgroundSize: "300% 300%",
          animation: "iris-pan 9s ease infinite",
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
        onPlaying={() => setPlaying(true)}
      >
        <source src="/aurora-hero.mp4" type="video/mp4" />
      </video>
    </div>
  )
}
