import { useEffect, useRef, useState } from "react"

/**
 * The living spatial backdrop the glass UI floats over.
 * A full-viewport looping muted video; until it actually starts ("playing")
 * we show an animated gradient + drifting orbs so the screen is never blank
 * or broken. Both layers are darkened/blurred so the foreground glass reads.
 */
export function SpatialBackground({ src = "/nova-bg.mp4" }: { src?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const onPlaying = () => setPlaying(true)
    v.addEventListener("playing", onPlaying)
    const p = v.play()
    if (p && typeof p.catch === "function") p.catch(() => {})
    return () => v.removeEventListener("playing", onPlaying)
  }, [])

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-background" aria-hidden="true">
      {/* Animated-gradient + orb fallback (always present, hidden by video sheen) */}
      <div className="absolute inset-0">
        <div className="nova-orb nova-orb-blue" />
        <div className="nova-orb nova-orb-violet" />
        <div className="nova-orb nova-orb-cyan" />
      </div>

      {/* Looping spatial video, fades in only once it is truly playing */}
      <video
        ref={videoRef}
        src={src}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover transition-opacity duration-1000"
        style={{ opacity: playing ? 1 : 0 }}
      />

      {/* Spatial depth scrim: darken + cool wash so glass panels pop */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_0%,rgba(5,6,10,0.25),rgba(5,6,10,0.78)_70%,rgba(5,6,10,0.92))]" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#05060a]/40 via-transparent to-[#05060a]/85" />
    </div>
  )
}
