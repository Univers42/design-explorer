import { useEffect, useRef, useState } from "react"

/**
 * Same-origin mp4 background (downloaded in the Docker build stage to
 * /hero.mp4). Shows an animated black gradient until the video is actually
 * playing, so a missing/blocked file never renders a broken player.
 */
export function VideoBg() {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const onPlaying = () => setPlaying(true)
    v.addEventListener("playing", onPlaying)
    v.play().catch(() => {})
    return () => v.removeEventListener("playing", onPlaying)
  }, [])

  return (
    <div className="absolute inset-0 bg-black">
      {/* animated fallback */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          playing ? "opacity-0" : "opacity-100"
        }`}
        aria-hidden="true"
      >
        <div className="absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-[#1d3a4a] blur-3xl animate-float" />
        <div className="absolute right-0 top-1/2 h-[28rem] w-[28rem] rounded-full bg-[#2a1d33] blur-3xl animate-float [animation-delay:-6s]" />
        <div className="absolute left-1/3 bottom-0 h-80 w-80 rounded-full bg-[#142b22] blur-3xl animate-float [animation-delay:-10s]" />
      </div>

      <video
        ref={ref}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
          playing ? "opacity-100" : "opacity-0"
        }`}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        src="/hero.mp4"
      />
    </div>
  )
}
