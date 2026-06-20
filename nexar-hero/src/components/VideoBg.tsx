import { useEffect, useRef, useState } from "react"

/**
 * Fullscreen looping background video (spec): fixed, object-cover, behind all
 * content. An animated aurora-gradient fallback fills the frame until the video
 * actually fires `playing`, so the glass always has vibrant color to refract and
 * the user never sees a broken/black player.
 */
export function VideoBg({ src = "/nexar.mp4" }: { src?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const v = videoRef.current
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
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#060814]">
      {/* animated aurora fallback / always-on color bed */}
      <div className="absolute inset-0">
        <div
          className="aurora-blob animate-drift"
          style={{
            width: 620,
            height: 620,
            top: "-12%",
            left: "-8%",
            background:
              "radial-gradient(circle, rgba(124,124,255,0.9), transparent 70%)",
          }}
        />
        <div
          className="aurora-blob animate-drift"
          style={{
            width: 560,
            height: 560,
            bottom: "-14%",
            right: "-6%",
            background:
              "radial-gradient(circle, rgba(255,122,194,0.8), transparent 70%)",
            animationDelay: "-7s",
          }}
        />
        <div
          className="aurora-blob animate-drift"
          style={{
            width: 520,
            height: 520,
            top: "30%",
            right: "22%",
            background:
              "radial-gradient(circle, rgba(54,224,210,0.75), transparent 70%)",
            animationDelay: "-13s",
          }}
        />
      </div>

      <video
        ref={videoRef}
        src={src}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover transition-opacity duration-1000"
        style={{ opacity: playing ? 1 : 0 }}
      />

      {/* darkening + tint so glass + white text always read against the video */}
      <div className="absolute inset-0 bg-[#060814]/45" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,8,20,0.35) 0%, rgba(6,8,20,0.15) 40%, rgba(6,8,20,0.7) 100%)",
        }}
      />
    </div>
  )
}
