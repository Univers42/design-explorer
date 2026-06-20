import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/*
  Hero video background (spec): full-screen, autoplay, loop, muted, playsInline,
  NO color overlays or filters. The video is downloaded same-origin at build time
  (public/hero.mp4). Until it fires `playing`, we show a FLAT solid color block
  (no gradient — flat design) so the player is never broken on screen.
*/
export function VideoBg({
  src = "/hero.mp4",
  className,
}: {
  src?: string
  className?: string
}) {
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
    <div className={cn("absolute inset-0 h-full w-full overflow-hidden", className)}>
      {/* Flat solid fallback — pure color block, no gradient */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 bg-ink flat-t",
          playing ? "opacity-0" : "opacity-100"
        )}
      />
      <video
        ref={ref}
        src={src}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        className={cn(
          "h-full w-full object-cover flat-t",
          playing ? "opacity-100" : "opacity-0"
        )}
      />
    </div>
  )
}
