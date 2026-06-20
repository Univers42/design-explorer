import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/**
 * Same-origin mp4 background with an animated cyber-gradient fallback that is
 * only hidden once the video actually fires "playing" — so a broken/blocked
 * video never shows an empty black box.
 */
export function VideoBg({
  src,
  className,
  tint = "cyan",
}: {
  src: string
  className?: string
  tint?: "cyan" | "magenta" | "violet"
}) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const onPlay = () => setPlaying(true)
    v.addEventListener("playing", onPlay)
    v.play().catch(() => {})
    return () => v.removeEventListener("playing", onPlay)
  }, [])

  const grad =
    tint === "magenta"
      ? "from-[#1a0420] via-[#3a0b3a] to-[#05060a]"
      : tint === "violet"
        ? "from-[#0a0626] via-[#1c1252] to-[#05060a]"
        : "from-[#03161c] via-[#062b3a] to-[#05060a]"

  return (
    <>
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 bg-gradient-to-br animate-pulse-glow",
          grad,
          className,
        )}
        style={{ opacity: playing ? 0 : 1, transition: "opacity .7s ease" }}
      />
      <video
        ref={ref}
        className={cn(
          "absolute inset-0 h-full w-full object-cover",
          className,
        )}
        style={{ opacity: playing ? 0.78 : 0, transition: "opacity .7s ease" }}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        src={src}
      />
    </>
  )
}
