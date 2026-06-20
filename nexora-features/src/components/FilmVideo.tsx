import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

type Props = {
  /** same-origin filename (downloaded in the Docker build), e.g. "/clip-01.mp4" */
  src: string
  className?: string
}

/**
 * Vintage footage frame. The clip is colour-graded with the analog filter
 * stack (.film-grade) and wears a tint + scanline overlay (.film-tint) so it
 * reads as developed film. A warm animated gradient sits behind and is only
 * covered once the video actually fires `playing` — so we never show a broken
 * player. On reveal the footage "develops" from a washed sepia to full colour.
 */
export function FilmVideo({ src, className }: Props) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const onPlaying = () => setPlaying(true)
    v.addEventListener("playing", onPlaying)
    // best-effort autoplay
    v.play().catch(() => {})
    return () => v.removeEventListener("playing", onPlaying)
  }, [])

  return (
    <div className={cn("film-tint relative overflow-hidden bg-film", className)}>
      {/* animated analog fallback (always present; covered when video plays) */}
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 transition-opacity duration-700",
          playing ? "opacity-0" : "opacity-100"
        )}
        style={{
          backgroundImage:
            "linear-gradient(120deg, #4a7b7c, #b9824f 45%, #a85a31 70%, #34595a)",
          backgroundSize: "300% 300%",
          animation: "leak-pulse 9s ease-in-out infinite",
        }}
      />
      <video
        ref={ref}
        src={src}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className={cn(
          "film-grade absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
          playing ? "develop opacity-100" : "opacity-0"
        )}
      />
    </div>
  )
}
