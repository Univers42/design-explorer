import { useEffect, useRef, useState } from "react"

/**
 * Raw full-screen background video (spec: object-cover, autoplay, loop, muted,
 * playsInline, NO dark/gradient overlay). An animated paper-toned gradient sits
 * behind it as a fallback and is revealed only until the video fires `playing`,
 * so a broken player never shows. The video itself plays un-dimmed.
 */
export function RawVideoBg() {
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
    <div className="absolute inset-0 -z-10 overflow-hidden bg-marker">
      {/* animated gradient fallback (also the canvas the video reveals over) */}
      <div
        aria-hidden
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          opacity: playing ? 0 : 1,
          backgroundImage:
            "linear-gradient(120deg, #1a1a1a 0%, #3a2f22 35%, #9b7e52 70%, #c4a77d 100%)",
          backgroundSize: "300% 300%",
          animation: "vexFallback 14s ease-in-out infinite",
        }}
      />
      <style>{`@keyframes vexFallback{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}`}</style>
      <video
        ref={ref}
        className="h-full w-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        src="/vex-hero.mp4"
      />
    </div>
  )
}
