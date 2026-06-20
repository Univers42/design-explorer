import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

type Props = {
  src: string
  className?: string
  /** dim overlay strength so dashboard panels stay legible over video */
  overlay?: number
}

/**
 * Full-bleed MP4 background (served same-origin from /public).
 * Fades in only once it's actually playing; the executive-tinted aurora
 * gradient fallback beneath always covers the area, so a failed/slow video
 * never shows a broken player.
 */
export function VideoBg({ src, className, overlay = 0.55 }: Props) {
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
    if (video.readyState >= 2) tryPlay()
    else video.addEventListener("loadeddata", tryPlay, { once: true })
    return () => video.removeEventListener("playing", onPlaying)
  }, [src])

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      {/* aurora fallback (always present, behind video) */}
      <div className="absolute inset-0 bg-[#070b16]" />
      <div className="orb-aurora orb-aurora-1 absolute" />
      <div className="orb-aurora orb-aurora-2 absolute" />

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

      {/* legibility veil — keep dashboard panels readable */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(180deg, rgba(7,11,22,${overlay}) 0%, rgba(7,11,22,${Math.min(
            overlay + 0.2,
            0.92
          )}) 100%)`,
        }}
      />
    </div>
  )
}
