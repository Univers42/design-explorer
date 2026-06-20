import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/**
 * Full-bleed cinematic background video (same-origin, downloaded at build).
 * Shows an animated deep-space gradient until the video reports `playing`,
 * so the player is never visibly broken. Respects reduced-motion.
 */
export function VideoBackdrop({ src }: { src: string }) {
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
    <div className="absolute inset-0 -z-10 overflow-hidden">
      {/* Animated fallback (always present, sits behind the video) */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_-10%,#1a1840_0%,#0a0a14_45%,#020203_100%)]" />
      <div className="blob animate-blob h-[42rem] w-[42rem] -left-40 -top-40 bg-accent/40" />
      <div className="blob animate-blob-slow h-[36rem] w-[36rem] right-[-12rem] top-24 bg-accent-2/30" />

      <video
        ref={ref}
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition-opacity duration-1000",
          playing ? "opacity-60" : "opacity-0"
        )}
        src={src}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
      />

      {/* Cinematic grade: vignette + deep gradient + grain so text stays legible */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,2,3,0.55)_0%,rgba(2,2,3,0.25)_40%,rgba(2,2,3,0.92)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_30%,transparent_40%,rgba(2,2,3,0.7)_100%)]" />
      <div className="grain absolute inset-0 opacity-60" />
    </div>
  )
}
