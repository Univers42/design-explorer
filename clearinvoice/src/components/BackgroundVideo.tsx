import { memo, useEffect, useRef, useState } from "react"
import Hls from "hls.js"
import { cn } from "@/lib/utils"

const SRC =
  "https://stream.mux.com/hUT6X11m1Vkw1QMxPOLgI761x2cfpi9bHFbi5cNg4014.m3u8"

/**
 * Memoized HLS background. Plays the .m3u8 natively via hls.js (or Safari's
 * native HLS). An animated mono gradient sits behind it and is only covered
 * once the video actually fires `playing` — so the player is never broken.
 * Cleans up the Hls instance on unmount to avoid AbortError.
 */
function BackgroundVideoImpl({ className }: { className?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

    let hls: Hls | null = null
    let cancelled = false

    const tryPlay = () => {
      const p = video.play()
      if (p && typeof p.catch === "function") p.catch(() => {})
    }

    const onPlaying = () => {
      if (!cancelled) setPlaying(true)
    }
    video.addEventListener("playing", onPlaying)

    if (reduce) {
      // Honour reduced-motion: keep the static gradient, skip the stream.
      return () => {
        cancelled = true
        video.removeEventListener("playing", onPlaying)
      }
    }

    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      // Native HLS (Safari/iOS)
      video.src = SRC
      video.addEventListener("loadedmetadata", tryPlay, { once: true })
    } else if (Hls.isSupported()) {
      hls = new Hls({ enableWorker: true, lowLatencyMode: false })
      hls.loadSource(SRC)
      hls.attachMedia(video)
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        if (!cancelled) tryPlay()
      })
      hls.on(Hls.Events.ERROR, (_e, data) => {
        if (data.fatal) {
          // leave the gradient fallback visible
          try {
            hls?.destroy()
          } catch {
            /* noop */
          }
          hls = null
        }
      })
    }

    return () => {
      cancelled = true
      video.removeEventListener("playing", onPlaying)
      video.removeEventListener("loadedmetadata", tryPlay)
      if (hls) {
        try {
          hls.destroy()
        } catch {
          /* noop */
        }
        hls = null
      }
    }
  }, [])

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      {/* Animated mono gradient fallback (visible until the video plays) */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(115deg, #0a0a0a 0%, #1c1c1c 28%, #2b2b2b 50%, #161616 72%, #0a0a0a 100%)",
          backgroundSize: "300% 300%",
          animation: "ci-bgmove 16s ease-in-out infinite",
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
        className="h-full w-full object-cover transition-opacity duration-700"
        style={{
          opacity: playing ? 1 : 0,
          // tilt toward the brand's monochrome statement
          filter: "grayscale(0.55) contrast(1.05) brightness(0.95)",
        }}
      />
      <style>{`
        @keyframes ci-bgmove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </div>
  )
}

export const BackgroundVideo = memo(BackgroundVideoImpl)
