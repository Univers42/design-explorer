import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

type Props = {
  /** Same-origin mp4 path (downloaded at build time), e.g. "/hero-bg.mp4" */
  src: string
  className?: string
  /** Tone of the animated fallback that sits behind the video. */
  aura?: "warm" | "deep"
}

/**
 * Full-bleed mp4 background. An animated warm-gradient fallback always sits
 * behind the video and is only covered once the video actually fires "playing",
 * so a blocked/failed asset degrades gracefully (never a broken player).
 */
export function VideoBg({ src, className, aura = "warm" }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const tryPlay = () => {
      const p = video.play()
      if (p && typeof p.catch === "function") p.catch(() => {})
    }
    const onPlaying = () => setPlaying(true)
    video.addEventListener("playing", onPlaying)
    video.addEventListener("loadeddata", tryPlay, { once: true })
    tryPlay()
    return () => {
      video.removeEventListener("playing", onPlaying)
    }
  }, [src])

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      {/* Always-present animated fallback */}
      <div className="absolute inset-0 bg-[#0e0c0a]" />
      <div className="qx-aura qx-aura-1" />
      <div
        className="qx-aura qx-aura-2"
        style={aura === "deep" ? { opacity: 0.35 } : undefined}
      />

      <video
        ref={videoRef}
        muted
        loop
        playsInline
        autoPlay
        preload="auto"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms]"
        style={{ opacity: playing ? 1 : 0 }}
      >
        <source src={src} type="video/mp4" />
      </video>
    </div>
  )
}
