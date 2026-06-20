import { useEffect, useRef, useState } from "react"
import Hls from "hls.js"
import { cn } from "@/lib/utils"

type Props = {
  src: string
  className?: string
  videoClassName?: string
}

/**
 * Full-bleed HLS video background via hls.js (native HLS on Safari).
 * The video fades in only once it's actually playing; if the stream fails
 * (e.g. a signed Mux URL has expired / is blocked), the animated aurora
 * fallback beneath stays visible — so the section never shows a broken video.
 */
export function HlsVideoBg({ src, className, videoClassName }: Props) {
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
      video.src = src
      video.addEventListener("loadedmetadata", tryPlay, { once: true })
    } else if (Hls.isSupported()) {
      hls = new Hls({ enableWorker: true, lowLatencyMode: false })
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
      <div className="absolute inset-0 bg-[#070a14]" />
      <div className="lx-aurora lx-aurora-1 absolute" />
      <div className="lx-aurora lx-aurora-2 absolute" />

      <video
        ref={videoRef}
        muted
        loop
        playsInline
        autoPlay
        crossOrigin="anonymous"
        aria-hidden="true"
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition-opacity duration-1000",
          videoClassName
        )}
        style={{ opacity: playing ? 1 : 0 }}
      />
    </div>
  )
}
