import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/**
 * Same-origin mp4 hero background (downloaded into /public/hero.mp4 at build
 * time by the Dockerfile). Until the clip fires 'playing', an animated
 * synthwave gradient stands in so the player is never seen broken.
 */
export function VideoBg({ src = "/hero.mp4" }: { src?: string }) {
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
    <div className="absolute inset-0 z-0 overflow-hidden bg-void">
      {/* Animated fallback — always rendered behind the video */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 120%, rgba(139,59,255,0.6), transparent 60%), radial-gradient(ellipse 50% 40% at 80% 10%, rgba(255,46,151,0.4), transparent 55%), linear-gradient(180deg,#0a0612,#1a0a2e 55%,#2a0a3a)",
        }}
      />
      <video
        ref={ref}
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
          playing ? "opacity-60" : "opacity-0",
        )}
        src={src}
        muted
        loop
        autoPlay
        playsInline
        preload="auto"
      />
      {/* Tint + readability gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-void via-void/40 to-void/70" />
      <div
        className="absolute inset-0 mix-blend-color"
        style={{ background: "linear-gradient(135deg, rgba(43,107,255,0.35), rgba(255,46,151,0.3))" }}
      />
    </div>
  )
}
