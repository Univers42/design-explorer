import { memo, useEffect, useRef, useState } from "react"
import Hls from "hls.js"
import { cn } from "@/lib/utils"

type Props = {
  src: string
  className?: string
}

/**
 * Memoized HLS video player (per spec) via hls.js, native HLS on Safari.
 * The video fades in only once it is actually `playing`; until then the
 * vaporwave sunset + retro grid fallback beneath stays visible, so the hero
 * never shows a broken player. Cleans up the hls instance on unmount.
 */
function HlsVideoBgImpl({ src, className }: Props) {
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
    <div className={cn("overflow-hidden", className)}>
      {/* Vaporwave sunset + retro grid fallback (always present, behind video) */}
      <div className="vapor-sunset-bg absolute inset-0" />
      <div className="absolute bottom-0 left-0 right-0 h-[42%]">
        <div className="vapor-grid absolute inset-0" />
      </div>
      <div className="absolute left-1/2 top-[6%] -translate-x-1/2">
        <div className="vapor-sun relative">
          <span className="vapor-sun-solid" />
        </div>
      </div>

      <video
        ref={videoRef}
        muted
        loop
        playsInline
        autoPlay
        crossOrigin="anonymous"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover transition-opacity duration-1000"
        style={{ opacity: playing ? 1 : 0 }}
      />
    </div>
  )
}

export const HlsVideoBg = memo(HlsVideoBgImpl)
