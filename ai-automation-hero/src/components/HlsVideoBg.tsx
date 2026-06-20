import { useEffect, useRef, useState } from "react"
import Hls from "hls.js"
import { cn } from "@/lib/utils"

/**
 * HLS background video (spec stream). A Memphis animated-gradient fallback shows
 * until the video actually fires `playing`, so the player is never broken.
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
    if (reduce) return

    let hls: Hls | null = null
    const onPlaying = () => setPlaying(true)
    video.addEventListener("playing", onPlaying)

    const tryPlay = () => {
      const p = video.play()
      if (p && typeof p.catch === "function") p.catch(() => {})
    }

    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = src
      video.addEventListener("loadedmetadata", tryPlay, { once: true })
    } else if (Hls.isSupported()) {
      hls = new Hls({ enableWorker: true, lowLatencyMode: true })
      hls.loadSource(src)
      hls.attachMedia(video)
      hls.on(Hls.Events.MANIFEST_PARSED, tryPlay)
    }

    return () => {
      video.removeEventListener("playing", onPlaying)
      if (hls) hls.destroy()
    }
  }, [src])

  return (
    <div className={cn("absolute inset-0 h-full w-full overflow-hidden", className)}>
      {/* Animated Memphis gradient fallback (also the reduced-motion poster). */}
      <div
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
        style={{
          background:
            "linear-gradient(125deg, #4d6cfa 0%, #9b5de5 30%, #ff5d9e 55%, #ff7a45 78%, #ffd23f 100%)",
          backgroundSize: "200% 200%",
          animation: "memphisPan 14s ease-in-out infinite",
        }}
      />
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
          playing ? "opacity-100" : "opacity-0"
        )}
      />
      <style>{`
        @keyframes memphisPan {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </div>
  )
}
