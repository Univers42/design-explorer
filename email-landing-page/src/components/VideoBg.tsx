import { useEffect, useRef, useState } from "react"

/**
 * Fixed full-screen cinematic background video (same-origin /aura-bg.mp4,
 * downloaded in the Docker build). An animated multi-layer gradient + grain
 * stays visible until the video actually fires `playing`, so the player is
 * never shown broken. Respects prefers-reduced-motion (poster only).
 */
export function VideoBg({ src = "/aura-bg.mp4" }: { src?: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const onPlaying = () => setPlaying(true)
    v.addEventListener("playing", onPlaying)
    if (!reduce) {
      const p = v.play()
      if (p && typeof p.catch === "function") p.catch(() => {})
    }
    return () => v.removeEventListener("playing", onPlaying)
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-0">
      {/* animated gradient fallback / first paint */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{ opacity: playing ? 0 : 1 }}
      >
        <div
          className="absolute inset-0 anim-float"
          style={{
            background:
              "radial-gradient(60% 50% at 25% 20%, rgba(0,31,63,0.9), transparent 70%), radial-gradient(50% 60% at 80% 30%, rgba(128,0,32,0.4), transparent 70%), radial-gradient(70% 70% at 50% 110%, rgba(34,139,34,0.28), transparent 70%)",
          }}
        />
      </div>

      <video
        ref={ref}
        src={src}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className="h-full w-full object-cover transition-opacity duration-1000"
        style={{ opacity: playing ? 0.5 : 0 }}
      />

      {/* hyperreal depth tint + vignette over the footage */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(5,6,8,0.55) 0%, rgba(5,6,8,0.35) 35%, rgba(4,6,12,0.85) 100%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          boxShadow: "inset 0 0 240px 60px rgba(0,0,0,0.85)",
        }}
      />
      {/* film grain */}
      <div className="grain absolute inset-0" />
    </div>
  )
}
