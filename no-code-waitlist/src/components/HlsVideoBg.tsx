import { useEffect, useRef, useState } from "react"
import Hls from "hls.js"
import { cn } from "@/lib/utils"

type Props = {
  src: string
  className?: string
}

/**
 * Full-bleed HLS video background via hls.js (native HLS on Safari).
 * The video fades in only once it's actually playing; if the stream fails,
 * the animated Y2K gradient fallback beneath stays visible — so the hero
 * never shows a broken player.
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
      {/* Y2K gradient fallback (always present, behind the video) */}
      <div className="absolute inset-0 bg-[#0b0220]" />
      <div
        className="y2k-bubble absolute -left-24 top-10 h-72 w-72"
        style={{ background: "radial-gradient(circle at 35% 30%, #ff8ad0, #ff2e9a 55%, transparent 72%)" }}
      />
      <div
        className="y2k-bubble absolute right-[-60px] top-1/3 h-80 w-80"
        style={{ background: "radial-gradient(circle at 40% 30%, #9ffcff, #00b3ff 55%, transparent 72%)", animationDelay: "1.4s" }}
      />
      <div
        className="y2k-bubble absolute left-1/3 bottom-[-40px] h-64 w-64"
        style={{ background: "radial-gradient(circle at 40% 30%, #e0a8ff, #9400d3 55%, transparent 72%)", animationDelay: "0.7s" }}
      />

      <video
        ref={videoRef}
        muted
        loop
        playsInline
        autoPlay
        crossOrigin="anonymous"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover mix-blend-screen transition-opacity duration-1000"
        style={{ opacity: playing ? 0.55 : 0 }}
      />

      {/* iridescent wash over the video so it always reads as Y2K */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(11,2,32,0.35) 0%, rgba(148,0,211,0.18) 45%, rgba(11,2,32,0.85) 100%)",
        }}
      />
    </div>
  )
}
