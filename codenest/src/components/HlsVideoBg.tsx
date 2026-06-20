import { useEffect, useRef, useState } from "react"
import Hls from "hls.js"
import { cn } from "@/lib/utils"

type Props = {
  src: string
  className?: string
}

/**
 * Full-bleed HLS video background via hls.js (native HLS on Safari).
 * enableWorker:false for stability in sandboxed environments (per spec).
 * The video fades in only once it's actually playing; if the stream fails
 * the bold animated-gradient fallback beneath stays visible — so the hero
 * never shows a broken video.
 */
export function HlsVideoBg({ src, className }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    let hls: Hls | null = null

    const tryPlay = () => {
      const p = video.play()
      if (p && typeof p.catch === "function") p.catch(() => {})
    }

    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      // Safari / native HLS
      video.src = src
      video.addEventListener("loadedmetadata", tryPlay, { once: true })
    } else if (Hls.isSupported()) {
      hls = new Hls({ enableWorker: false, lowLatencyMode: false })
      hls.loadSource(src)
      hls.attachMedia(video)
      hls.on(Hls.Events.MANIFEST_PARSED, tryPlay)
    }

    const onPlaying = () => setPlaying(true)
    video.addEventListener("playing", onPlaying)

    return () => {
      video.removeEventListener("playing", onPlaying)
      if (hls) hls.destroy()
    }
  }, [src])

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      {/* Bold neubrutalist gradient fallback (always present, behind the video) */}
      <div className="absolute inset-0 bg-violet" />
      <div
        className="absolute inset-0 opacity-90"
        style={{
          background:
            "linear-gradient(120deg, var(--color-violet) 0%, var(--color-pink) 45%, var(--color-orange) 100%)",
        }}
      />

      <video
        ref={videoRef}
        muted
        loop
        playsInline
        autoPlay
        crossOrigin="anonymous"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700"
        style={{
          opacity: playing ? 1 : 0,
          filter: "contrast(1.15) saturate(1.2)",
        }}
      />
    </div>
  )
}
