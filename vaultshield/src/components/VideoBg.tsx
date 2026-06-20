import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/**
 * Same-origin mp4 background (downloaded into /public/hero.mp4 at build time).
 * Until the element fires `playing`, an animated true-black gradient stands in,
 * so the player is never seen broken. Heavily darkened to preserve the OLED
 * (pure-black) aesthetic — the video reads as ambient motion, not imagery.
 */
export function VideoBg() {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const onPlaying = () => setPlaying(true)
    v.addEventListener("playing", onPlaying)
    v.play().catch(() => {})
    return () => v.removeEventListener("playing", onPlaying)
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden bg-black" aria-hidden>
      {/* animated gradient fallback — visible until video is truly playing */}
      <div
        className={cn(
          "absolute inset-0 transition-opacity duration-700",
          playing ? "opacity-0" : "opacity-100"
        )}
        style={{
          backgroundImage:
            "radial-gradient(60% 50% at 30% 20%, rgba(43,255,136,0.10), transparent 60%), radial-gradient(50% 60% at 80% 30%, rgba(157,107,255,0.12), transparent 60%), radial-gradient(70% 60% at 50% 100%, rgba(61,240,255,0.08), transparent 60%)",
        }}
      >
        <div className="drift absolute -left-32 top-1/4 h-80 w-80 rounded-full bg-neon-green/10 blur-[120px]" />
        <div className="drift absolute right-0 top-0 h-96 w-96 rounded-full bg-neon-violet/10 blur-[130px]" />
      </div>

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
        <source src="/hero.mp4" type="video/mp4" />
      </video>

      {/* OLED darkening + vignette so true black dominates the canvas */}
      <div className="absolute inset-0 bg-black/70" />
      <div className="grid-oled absolute inset-0 opacity-40" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 0%, transparent 30%, rgba(0,0,0,0.7) 75%, #000 100%)",
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black to-transparent" />
    </div>
  )
}
