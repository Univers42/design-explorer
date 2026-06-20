import { useEffect, useRef, useState } from "react"

/**
 * Full-bleed background video for the hero, rendered in grayscale + high
 * contrast to stay true to "Minimalist Monochrome". The mp4 is downloaded at
 * Docker build time into /public and served same-origin (/zenith-bg.mp4).
 *
 * Until the video fires `playing`, an animated black/white gradient covers the
 * surface so the player is never seen broken.
 */
export function HeroVideoBg() {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const onPlaying = () => setPlaying(true)
    v.addEventListener("playing", onPlaying)
    // Best-effort autoplay (muted) — ignore rejection.
    void v.play().catch(() => {})
    return () => v.removeEventListener("playing", onPlaying)
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      {/* Animated monochrome gradient fallback */}
      <div
        aria-hidden
        className={`absolute inset-0 transition-opacity duration-700 ${
          playing ? "opacity-0" : "opacity-100"
        }`}
        style={{
          background:
            "radial-gradient(120% 120% at 50% -10%, #2a2a2a 0%, #000 55%), repeating-linear-gradient(135deg, rgba(255,255,255,0.05) 0px, rgba(255,255,255,0.05) 1px, transparent 1px, transparent 10px)",
        }}
      />
      <video
        ref={ref}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
          playing ? "opacity-100" : "opacity-0"
        }`}
        style={{ filter: "grayscale(1) contrast(1.25) brightness(0.55)" }}
      >
        <source src="/zenith-bg.mp4" type="video/mp4" />
      </video>
      {/* Ink wash so the white serif type always reads */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.35) 40%, rgba(0,0,0,0.78) 100%)",
        }}
      />
    </div>
  )
}
