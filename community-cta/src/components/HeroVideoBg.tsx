import { useEffect, useRef, useState } from "react"

/**
 * Same-origin MP4 hero background (downloaded in the Docker build stage).
 * An animated aurora gradient sits underneath and only stays visible until the
 * video actually fires `playing`, so a stalled/blocked video never shows a
 * broken player — it just keeps the gradient stage.
 */
export function HeroVideoBg() {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const onPlaying = () => setPlaying(true)
    v.addEventListener("playing", onPlaying)
    const p = v.play()
    if (p && typeof p.catch === "function") p.catch(() => {})
    return () => v.removeEventListener("playing", onPlaying)
  }, [])

  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      {/* Animated fallback stage — always rendered, hidden once video plays */}
      <div className="absolute inset-0 bg-ink" />
      <div className="aurora absolute inset-0 opacity-90 float-slow" aria-hidden />

      <video
        ref={ref}
        className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700"
        style={{ opacity: playing ? 0.55 : 0 }}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster=""
      >
        <source src="/community.mp4" type="video/mp4" />
      </video>

      {/* Legibility scrim + grid texture so the headline always reads clearly */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(7,11,30,0.55) 0%, rgba(7,11,30,0.35) 38%, rgba(7,11,30,0.82) 100%)",
        }}
        aria-hidden
      />
      <div className="grid-noise absolute inset-0 opacity-60" aria-hidden />
    </div>
  )
}
