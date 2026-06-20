import { useEffect, useRef, useState } from "react"

/* Same-origin hero video (downloaded into /public at build time).
   Until it fires `playing`, we show a FLAT animated fallback: solid
   color blocks + a geometric dot grid — never a broken player.
   A flat solid-color scrim keeps hero text legible (no gradient). */
export function VideoBg() {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) return
    const onPlaying = () => setPlaying(true)
    v.addEventListener("playing", onPlaying)
    const p = v.play()
    if (p && typeof p.catch === "function") p.catch(() => {})
    return () => v.removeEventListener("playing", onPlaying)
  }, [])

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Flat animated fallback — solid blocks, no gradient surfaces */}
      <div className="absolute inset-0 bg-ink" />
      <div className="absolute -right-24 -top-24 h-[60vh] w-[60vh] rounded-full bg-blue/80" />
      <div className="absolute left-[8%] bottom-[-10vh] h-[40vh] w-[40vh] rotate-12 bg-amber/80" />
      <div className="dotgrid absolute inset-0 opacity-[0.18]" />

      <video
        ref={ref}
        src="/hero.mp4"
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 h-full w-full object-cover flat-transition"
        style={{ opacity: playing ? 1 : 0 }}
      />

      {/* Solid flat scrim (single color + alpha, NOT a gradient) */}
      <div className="absolute inset-0 bg-ink/55" />
    </div>
  )
}
