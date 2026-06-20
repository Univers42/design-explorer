import { useEffect, useRef, useState } from "react"
import Hls from "hls.js"
import { cn } from "@/lib/utils"

/**
 * HLS background per spec: stream the Mux .m3u8 via hls.js (with native HLS
 * detection for Safari/iOS), autoplay muted + inline, switch to the highest
 * quality once the manifest loads. An animated CSS-gradient sits behind it and
 * is only covered once the video actually fires `playing`, so a broken or slow
 * stream never shows an empty/black player.
 */
export function HlsVideoBg({
  src,
  className,
}: {
  src: string
  className?: string
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) return // keep the calm gradient, no video motion

    const onPlaying = () => setPlaying(true)
    video.addEventListener("playing", onPlaying)

    let hls: Hls | null = null

    const tryPlay = () => {
      const p = video.play()
      if (p && typeof p.catch === "function") p.catch(() => {})
    }

    // Native HLS (Safari / iOS)
    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = src
      video.addEventListener("loadedmetadata", tryPlay, { once: true })
    } else if (Hls.isSupported()) {
      hls = new Hls({
        capLevelToPlayerSize: false,
        maxMaxBufferLength: 30,
        maxBufferLength: 20,
        maxBufferSize: 60 * 1000 * 1000,
        enableWorker: true,
      })
      hls.loadSource(src)
      hls.attachMedia(video)
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        // jump to the highest available quality level
        if (hls) hls.currentLevel = hls.levels.length - 1
        tryPlay()
      })
      hls.on(Hls.Events.ERROR, (_e, data) => {
        if (!data.fatal || !hls) return
        switch (data.type) {
          case Hls.ErrorTypes.NETWORK_ERROR:
            hls.startLoad()
            break
          case Hls.ErrorTypes.MEDIA_ERROR:
            hls.recoverMediaError()
            break
          default:
            hls.destroy()
            hls = null
            setPlaying(false)
        }
      })
    }

    return () => {
      video.removeEventListener("playing", onPlaying)
      if (hls) hls.destroy()
    }
  }, [src])

  return (
    <div className={cn("absolute inset-0 h-full w-full overflow-hidden", className)}>
      {/* animated gradient fallback — always rendered, covered once video plays */}
      <div className="hero-fallback absolute inset-0 h-full w-full" aria-hidden="true" />
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700"
        style={{ opacity: playing ? 1 : 0 }}
      />
      {/* legibility wash over the video */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(244,246,248,0.55) 0%, rgba(244,246,248,0.35) 38%, rgba(244,246,248,0.72) 100%)",
        }}
        aria-hidden="true"
      />
    </div>
  )
}
