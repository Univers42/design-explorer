import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/**
 * Same-origin looping video background with an animated-gradient fallback.
 * The gradient shows until the video fires `playing`, so we never flash a
 * black/broken player.
 */
export function VideoBg({
  src,
  poster,
  className,
}: {
  src: string
  poster?: string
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
    <div className={cn("absolute inset-0 overflow-hidden", className)} aria-hidden="true">
      {/* Animated gradient fallback */}
      <div
        className="absolute inset-0 bg-[length:200%_200%]"
        style={{
          backgroundImage:
            "linear-gradient(120deg, #0b1120 0%, #142046 35%, #1d4ed8 60%, #ea580c 120%)",
          animation: "vbg-pan 14s ease-in-out infinite alternate",
        }}
      />
      <style>{`@keyframes vbg-pan{0%{background-position:0% 50%}100%{background-position:100% 50%}}`}</style>
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="auto"
        className={cn(
          "h-full w-full object-cover transition-opacity duration-700",
          playing ? "opacity-100" : "opacity-0"
        )}
      />
    </div>
  )
}
