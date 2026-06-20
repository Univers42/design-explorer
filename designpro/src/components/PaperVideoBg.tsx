import { useEffect, useRef, useState } from "react"

/**
 * E-Ink media plate. Plays the same-origin hero.mp4, but renders it as a
 * grayscale, high-contrast, multiply-blended "printed plate" sitting under a
 * halftone dot screen — so the moving footage reads like an e-ink page, not a
 * glossy video. A static paper fill shows until the clip is actually 'playing',
 * so the player is never visibly broken.
 */
export default function PaperVideoBg() {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  useEffect(() => {
    const v = ref.current
    if (!v || reduced) return
    const onPlay = () => setPlaying(true)
    v.addEventListener("playing", onPlay)
    v.play().catch(() => setPlaying(false))
    return () => v.removeEventListener("playing", onPlay)
  }, [reduced])

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* paper base always visible (no broken-player flash) */}
      <div className="absolute inset-0 bg-paper" />

      {!reduced && (
        <video
          ref={ref}
          className="eink-media absolute inset-0 h-full w-full object-cover transition-none"
          style={{ opacity: playing ? 0.5 : 0 }}
          src="/hero.mp4"
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
        />
      )}

      {/* halftone dot screen — the dithered e-ink texture over the footage */}
      <div className="halftone absolute inset-0 opacity-[0.18]" />

      {/* heavy paper vignette so type stays legible (top + bottom) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(253,251,247,0.78) 0%, rgba(253,251,247,0.35) 30%, rgba(253,251,247,0.45) 70%, rgba(253,251,247,0.92) 100%)",
        }}
      />
    </div>
  )
}
