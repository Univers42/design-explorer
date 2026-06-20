import { useEffect, useRef, useState } from "react"
import Hls from "hls.js"
import { cn } from "@/lib/utils"

/**
 * Full-bleed HLS background video.
 * Streams a Mux .m3u8 via hls.js (or native HLS on Safari). An animated
 * aurora gradient is shown underneath until the video actually fires
 * `playing`, so a broken/slow stream never leaves an empty black card.
 */
export function HlsVideoBg({
  src,
  className,
  videoClassName,
  style,
}: {
  src: string
  className?: string
  videoClassName?: string
  style?: React.CSSProperties
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    let hls: Hls | null = null
    const onPlaying = () => setPlaying(true)
    video.addEventListener("playing", onPlaying)

    const tryPlay = () => {
      const p = video.play()
      if (p && typeof p.catch === "function") p.catch(() => {})
    }

    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      // Native HLS (Safari / iOS)
      video.src = src
      video.addEventListener("loadedmetadata", tryPlay, { once: true })
    } else if (Hls.isSupported()) {
      hls = new Hls({ enableWorker: true, lowLatencyMode: false })
      hls.loadSource(src)
      hls.attachMedia(video)
      hls.on(Hls.Events.MANIFEST_PARSED, tryPlay)
    } else {
      // No HLS support — fallback gradient stays.
      video.src = src
    }

    return () => {
      video.removeEventListener("playing", onPlaying)
      if (hls) hls.destroy()
    }
  }, [src])

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      {/* Animated fallback — only visible until the stream is playing */}
      <div
        aria-hidden="true"
        className={cn(
          "aurora-bg absolute inset-0 transition-opacity duration-700",
          playing ? "opacity-0" : "opacity-100"
        )}
      />
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
          playing ? "opacity-100" : "opacity-0",
          videoClassName
        )}
        style={style}
      />
    </div>
  )
}
