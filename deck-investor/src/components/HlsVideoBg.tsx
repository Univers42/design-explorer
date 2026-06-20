import { useEffect, useRef, useState } from "react"
import Hls from "hls.js"
import { cn } from "@/lib/utils"

type Props = {
  src: string
  className?: string
}

/**
 * Background HLS video. An animated Bauhaus gradient sits behind it and is
 * only covered once the video actually fires `playing` — so a broken or
 * blocked stream never shows an empty/black box.
 */
export function HlsVideoBg({ src, className }: Props) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) return // keep the animated gradient still; don't autoplay video

    const onPlaying = () => setPlaying(true)
    video.addEventListener("playing", onPlaying)

    let hls: Hls | null = null

    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      // Native HLS (Safari)
      video.src = src
      video.play().catch(() => {})
    } else if (Hls.isSupported()) {
      hls = new Hls({ autoStartLoad: true })
      hls.loadSource(src)
      hls.attachMedia(video)
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(() => {})
      })
      hls.on(Hls.Events.ERROR, (_e, data) => {
        if (data.fatal) {
          try {
            hls?.destroy()
          } catch {
            /* noop */
          }
        }
      })
    }

    return () => {
      video.removeEventListener("playing", onPlaying)
      try {
        hls?.destroy()
      } catch {
        /* noop */
      }
    }
  }, [src])

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      {/* Fallback: animated Bauhaus color-block gradient */}
      <div className="absolute inset-0 bauhaus-bg-anim" aria-hidden />
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        autoPlay
        aria-hidden
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
          playing ? "opacity-100" : "opacity-0"
        )}
      />
    </div>
  )
}
