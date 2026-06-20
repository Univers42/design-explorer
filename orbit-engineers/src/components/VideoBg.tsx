import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

const SOURCES = ["/orbit-0.mp4", "/orbit-1.mp4", "/orbit-2.mp4"]

/**
 * Three fixed full-screen videos that crossfade with the active section
 * (transition-opacity duration-700, per spec). Until a clip fires `playing`,
 * an animated cyan/indigo orbital gradient covers it so the player never
 * appears broken (SHARED CONVENTIONS video rule).
 */
export function VideoBg({ active }: { active: number }) {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-background">
      {/* animated fallback — always present behind the clips */}
      <div className="orbit-fallback absolute inset-0" aria-hidden />
      {SOURCES.map((src, i) => (
        <Clip key={src} src={src} show={i === active} />
      ))}
      {/* readability scrim over everything */}
      <div className="scrim absolute inset-0" aria-hidden />
    </div>
  )
}

function Clip({ src, show }: { src: string; show: boolean }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const onPlaying = () => setPlaying(true)
    v.addEventListener("playing", onPlaying)
    const p = v.play()
    if (p && typeof p.catch === "function") p.catch(() => {})
    return () => v.removeEventListener("playing", onPlaying)
  }, [])

  return (
    <video
      ref={ref}
      src={src}
      autoPlay
      loop
      muted
      playsInline
      aria-hidden
      className={cn(
        "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
        show && playing ? "opacity-100" : "opacity-0"
      )}
    />
  )
}
