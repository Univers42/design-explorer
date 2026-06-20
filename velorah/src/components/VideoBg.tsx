import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"
import { AuroraField } from "./AuroraField"

type Props = {
  src: string
  className?: string
}

/**
 * Full-bleed mp4 video background. The video fades in only once it is
 * actually playing; until then (or if it fails to load) the animated
 * Aurora gradient field beneath stays visible — so the hero is never blank
 * or broken. A dark aurora wash over the top keeps the editorial type legible.
 */
export function VideoBg({ src, className }: Props) {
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

    video.addEventListener("loadeddata", tryPlay, { once: true })
    video.addEventListener("playing", onPlaying)
    tryPlay()

    return () => {
      video.removeEventListener("playing", onPlaying)
    }
  }, [src])

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      {/* Aurora gradient fallback — always present, behind the video */}
      <div className="absolute inset-0 bg-background" />
      <AuroraField />

      <video
        ref={videoRef}
        src={src}
        muted
        loop
        playsInline
        autoPlay
        preload="auto"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms]"
        style={{ opacity: playing ? 1 : 0 }}
      />

      {/* Aurora wash: keeps text readable + ties video into the palette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 0%, rgba(3,20,43,0.35) 0%, rgba(3,20,43,0.55) 45%, rgba(3,20,43,0.85) 100%)",
        }}
      />
      <div
        className="absolute inset-0 mix-blend-screen opacity-40"
        style={{
          background:
            "linear-gradient(120deg, rgba(47,107,255,0.25), rgba(255,79,216,0.18) 45%, rgba(54,232,255,0.22))",
        }}
      />
    </div>
  )
}
