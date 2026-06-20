import { useEffect, useRef, useState } from "react"
import Hls from "hls.js"
import { cn } from "@/lib/utils"

type Props = {
  src: string
  fallbackSrc?: string
  className?: string
}

/**
 * Native <video> HLS hero player driven by a custom hls.js useEffect hook
 * (no react-player, per spec). The video uses mix-blend-screen so its black
 * background melts into the page. It fades in only once it actually fires
 * 'playing'; until then (or if the stream is dead/expired) the animated
 * purple/pink aurora behind it stays visible, so the hero never shows a
 * broken player. If HLS load errors, we fall back to the provided mp4.
 */
export function HeroVideo({ src, fallbackSrc, className }: Props) {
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

    const useFallbackMp4 = () => {
      if (!fallbackSrc) return
      if (hls) {
        hls.destroy()
        hls = null
      }
      video.src = fallbackSrc
      video.addEventListener("loadedmetadata", tryPlay, { once: true })
    }

    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      // Safari / native HLS
      video.src = src
      video.addEventListener("loadedmetadata", tryPlay, { once: true })
      video.addEventListener("error", useFallbackMp4, { once: true })
    } else if (Hls.isSupported()) {
      hls = new Hls({ enableWorker: true, lowLatencyMode: false })
      hls.loadSource(src)
      hls.attachMedia(video)
      hls.on(Hls.Events.MANIFEST_PARSED, tryPlay)
      hls.on(Hls.Events.ERROR, (_evt, data) => {
        if (data.fatal) useFallbackMp4()
      })
    } else {
      useFallbackMp4()
    }

    const onPlaying = () => setPlaying(true)
    video.addEventListener("playing", onPlaying)

    return () => {
      video.removeEventListener("playing", onPlaying)
      if (hls) hls.destroy()
    }
  }, [src, fallbackSrc])

  return (
    <div className={cn("relative w-full", className)}>
      {/* Animated aurora fallback (always present, behind the video) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[150px] -z-10 h-[60%] overflow-hidden"
      >
        <div className="aurora aurora-1 absolute" />
        <div className="aurora aurora-2 absolute" />
        <div className="aurora aurora-3 absolute" />
      </div>

      <video
        ref={videoRef}
        muted
        loop
        playsInline
        autoPlay
        crossOrigin="anonymous"
        aria-hidden="true"
        className="block h-auto w-full mix-blend-screen transition-opacity duration-1000"
        style={{ opacity: playing ? 1 : 0 }}
      />

      {/* Gradient fade over the video container */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#010101] via-transparent to-[#010101]"
      />
    </div>
  )
}
