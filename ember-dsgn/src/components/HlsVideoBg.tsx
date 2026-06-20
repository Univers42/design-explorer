import { useEffect, useRef, useState } from "react"
import Hls from "hls.js"
import { cn } from "@/lib/utils"

type Props = {
  src: string
  className?: string
  mirror?: boolean
  rate?: number
}

/**
 * Full-bleed HLS video background via hls.js (native HLS on Safari).
 * The video fades in only once it's actually 'playing'; if the stream fails
 * (e.g. a signed Mux URL expires or is blocked) the animated ember-gradient
 * fallback beneath stays visible — so the hero never shows a broken player.
 */
export function HlsVideoBg({ src, className, mirror = true, rate = 0.7 }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    let hls: Hls | null = null

    const tryPlay = () => {
      try {
        video.playbackRate = rate
      } catch {
        /* ignore */
      }
      const p = video.play()
      if (p && typeof p.catch === "function") p.catch(() => {})
    }

    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      // Safari / native HLS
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
  }, [src, rate])

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      {/* Animated ember-gradient fallback (always present, behind the video) */}
      <div className="absolute inset-0 bg-[#080808]" />
      <div className="em-glow em-glow-1 absolute" />
      <div className="em-glow em-glow-2 absolute" />
      <div className="em-glow em-glow-3 absolute" />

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
          mirror && "scale-x-[-1]"
        )}
        style={{ opacity: playing ? 1 : 0 }}
      />
    </div>
  )
}
