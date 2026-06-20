import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/**
 * Full-bleed mp4 background (served same-origin as /hero.mp4).
 * Until the video fires 'playing', a Retro-Futurism synthwave fallback
 * (starfield + sunset + animated grid horizon) is shown so the player
 * never looks broken. The video, when ready, fades over it.
 */
export default function VideoBg() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const onPlaying = () => setPlaying(true)
    v.addEventListener("playing", onPlaying)
    // best-effort autoplay
    v.play().catch(() => {})
    return () => v.removeEventListener("playing", onPlaying)
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#05030f]">
      {/* ---- Synthwave fallback (always rendered; video fades over it) ---- */}
      <div className="absolute inset-0 starfield opacity-70" />
      {/* retro sun */}
      <div
        className="absolute left-1/2 top-[28%] h-[44vw] w-[44vw] max-h-[420px] max-w-[420px] -translate-x-1/2 rounded-full rf-pulse"
        style={{
          background:
            "radial-gradient(circle at 50% 40%, #ff8a3d 0%, #ff2ea6 42%, #8b34ff 78%, transparent 80%)",
          filter: "blur(2px) drop-shadow(0 0 60px rgba(255,46,166,0.45))",
        }}
      />
      {/* sun scan-stripes mask */}
      <div
        className="absolute left-1/2 top-[28%] h-[44vw] w-[44vw] max-h-[420px] max-w-[420px] -translate-x-1/2 rounded-full overflow-hidden"
        aria-hidden
      >
        <div
          className="absolute inset-x-0 bottom-0 h-1/2"
          style={{
            background:
              "repeating-linear-gradient(to bottom, transparent 0 10px, rgba(5,3,15,0.85) 10px 18px)",
            animation: "sun-shimmer 4s linear infinite",
          }}
        />
      </div>
      {/* grid horizon */}
      <div className="absolute inset-x-0 bottom-0 h-[46%]">
        <div className="grid-horizon absolute inset-0" />
      </div>

      {/* ---- Video over the fallback ---- */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition-opacity duration-1000",
          playing ? "opacity-70" : "opacity-0"
        )}
      >
        <source src="/hero.mp4" type="video/mp4" />
      </video>

      {/* ---- Color grade + vignette so it reads as synthwave ---- */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(5,3,15,0.55) 0%, rgba(8,6,28,0.35) 45%, rgba(5,3,15,0.92) 100%)",
        }}
      />
      <div
        className="absolute inset-0 mix-blend-color opacity-40"
        style={{
          background:
            "linear-gradient(120deg, rgba(0,240,255,0.5), rgba(139,52,255,0.4) 50%, rgba(255,46,166,0.5))",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          boxShadow: "inset 0 0 200px 40px rgba(5,3,15,0.9)",
        }}
      />
    </div>
  )
}
