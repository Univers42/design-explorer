import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

type Props = {
  src: string
  className?: string
}

/**
 * Full-bleed mp4 video background. The video fades in only once it's actually
 * playing; until then (or if it fails) the animated cyber-grid gradient
 * beneath stays visible — so the hero never shows a broken player.
 */
export function VideoBg({ src, className }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const onPlaying = () => setPlaying(true)
    video.addEventListener("playing", onPlaying)
    const p = video.play()
    if (p && typeof p.catch === "function") p.catch(() => {})
    return () => video.removeEventListener("playing", onPlaying)
  }, [src])

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      {/* Animated cyber gradient fallback (always behind the video) */}
      <div className="absolute inset-0 bg-void" />
      <div
        className="orb-pulse absolute -left-24 top-1/4 h-[26rem] w-[26rem] rounded-full blur-[90px]"
        style={{ background: "radial-gradient(circle, rgba(0,240,255,0.5), transparent 70%)" }}
      />
      <div
        className="orb-pulse absolute -right-16 bottom-0 h-[28rem] w-[28rem] rounded-full blur-[100px]"
        style={{ background: "radial-gradient(circle, rgba(255,43,214,0.45), transparent 70%)", animationDelay: "2s" }}
      />

      <video
        ref={videoRef}
        muted
        loop
        playsInline
        autoPlay
        crossOrigin="anonymous"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover transition-opacity duration-1000"
        style={{ opacity: playing ? 0.55 : 0 }}
        src={src}
      />
      {/* Neon duotone wash so any source video reads as cyberpunk */}
      <div
        className="absolute inset-0 mix-blend-color"
        style={{ background: "linear-gradient(120deg, rgba(0,240,255,0.35), rgba(124,92,255,0.25) 50%, rgba(255,43,214,0.35))" }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-void via-void/30 to-void/60" />
      {/* fine grid over video */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,240,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0,240,255,0.08) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
    </div>
  )
}
