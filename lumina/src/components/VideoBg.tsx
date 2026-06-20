import { useEffect, useRef, useState } from "react"

/**
 * Immersive background video, served same-origin (downloaded at build time).
 * Until the video is actually 'playing', we keep the animated aurora gradient
 * visible so the page never shows a black or broken player.
 */
export function VideoBg() {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const onPlaying = () => setPlaying(true)
    v.addEventListener("playing", onPlaying)
    // Best-effort autoplay (muted autoplay is allowed by browsers).
    const tryPlay = v.play()
    if (tryPlay && typeof tryPlay.catch === "function") tryPlay.catch(() => {})
    return () => v.removeEventListener("playing", onPlaying)
  }, [])

  return (
    <>
      {/* Animated vibrant base — always present, gives glass something to refract */}
      <div className="aurora-bg" aria-hidden="true">
        <div
          className="aurora-blob animate-drift"
          style={{
            width: "46vw",
            height: "46vw",
            left: "-8vw",
            top: "-6vw",
            background:
              "radial-gradient(circle, rgba(139,108,255,0.85), transparent 65%)",
          }}
        />
        <div
          className="aurora-blob animate-drift-slow"
          style={{
            width: "40vw",
            height: "40vw",
            right: "-6vw",
            top: "4vw",
            background:
              "radial-gradient(circle, rgba(79,214,255,0.7), transparent 65%)",
          }}
        />
        <div
          className="aurora-blob animate-drift"
          style={{
            width: "44vw",
            height: "44vw",
            left: "20vw",
            bottom: "-14vw",
            background:
              "radial-gradient(circle, rgba(255,122,217,0.6), transparent 65%)",
          }}
        />
      </div>

      <video
        ref={ref}
        className={`fixed inset-0 z-0 h-full w-full object-cover transition-opacity duration-[1200ms] ${
          playing ? "opacity-70" : "opacity-0"
        }`}
        src="/lumina-bg.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
      />

      {/* Readability scrim over whatever is behind the glass */}
      <div
        className="fixed inset-0 z-0 bg-gradient-to-b from-[#060914]/40 via-[#060914]/20 to-[#060914]/80"
        aria-hidden="true"
      />
    </>
  )
}
