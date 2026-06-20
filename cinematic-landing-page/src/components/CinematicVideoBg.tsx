import { useEffect, useRef, useState } from "react"
import { REELS } from "@/data"

/**
 * Same-origin cinematic reel slider for the OLED hero.
 * - Cross-fades between three locally-served mp4s.
 * - Shows an animated true-black gradient + ambient blobs as a fallback
 *   that is only hidden once a reel actually fires the `playing` event,
 *   so we never flash a broken player.
 */
export default function CinematicVideoBg() {
  const [active, setActive] = useState(0)
  const [ready, setReady] = useState(false)
  const refs = useRef<(HTMLVideoElement | null)[]>([])

  // Advance the slide when the active reel ends; loop the set.
  useEffect(() => {
    const v = refs.current[active]
    if (!v) return
    const next = () => setActive((i) => (i + 1) % REELS.length)
    v.addEventListener("ended", next)
    return () => v.removeEventListener("ended", next)
  }, [active])

  // Play active, pause others.
  useEffect(() => {
    refs.current.forEach((v, i) => {
      if (!v) return
      if (i === active) {
        v.currentTime = 0
        const p = v.play()
        if (p && typeof p.catch === "function") p.catch(() => {})
      } else {
        v.pause()
      }
    })
  }, [active])

  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      {/* animated true-black fallback (also the bed behind the video) */}
      <div className="absolute inset-0">
        <div
          className="ambient ambient-gold"
          style={{ width: "60vw", height: "60vw", top: "-15%", left: "-8%" }}
        />
        <div
          className="ambient ambient-violet"
          style={{ width: "55vw", height: "55vw", bottom: "-18%", right: "-10%" }}
        />
      </div>

      {REELS.map((src, i) => (
        <video
          key={src}
          ref={(el) => {
            refs.current[i] = el
          }}
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ease-out"
          style={{ opacity: ready && i === active ? 1 : 0 }}
          src={src}
          muted
          playsInline
          preload={i === 0 ? "auto" : "metadata"}
          autoPlay={i === 0}
          onPlaying={() => i === active && setReady(true)}
        />
      ))}

      {/* OLED grade: vignette + bottom fade to true black so type stays AAA-legible */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_25%,transparent_30%,rgba(0,0,0,0.55)_72%,#000_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black via-black/85 to-transparent" />
      <div className="pointer-events-none absolute inset-0 scanline opacity-40" />

      {/* slide dots */}
      <div className="absolute bottom-[9vh] left-1/2 z-30 flex -translate-x-1/2 gap-2">
        {REELS.map((_, i) => (
          <button
            key={i}
            aria-label={`Show reel ${i + 1}`}
            onClick={() => {
              setReady(false)
              setActive(i)
            }}
            className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
              i === active ? "w-8 bg-gold" : "w-3 bg-white/25 hover:bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  )
}
