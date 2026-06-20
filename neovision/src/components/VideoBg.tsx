import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

type Props = {
  src: string
  className?: string
}

/**
 * Full-bleed mp4 video background. The video fades in only once it's actually
 * playing; until then (or if it never loads) the animated aurora gradient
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
      {/* Animated aurora fallback (always present, behind the video) */}
      <div className="absolute inset-0 bg-[#070b16]" />
      <div className="nv-aurora nv-aurora-1 absolute" />
      <div className="nv-aurora nv-aurora-2 absolute" />

      <video
        ref={videoRef}
        src={src}
        muted
        loop
        playsInline
        autoPlay
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000"
        style={{ opacity: playing ? 0.55 : 0 }}
      />
      {/* Vignette + gradient grade so foreground text stays legible */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#070b16]/40 via-[#070b16]/55 to-[#070b16]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_40%,transparent_0%,rgba(7,11,22,0.6)_100%)]" />
    </div>
  )
}
