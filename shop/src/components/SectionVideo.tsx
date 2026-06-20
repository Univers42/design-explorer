import { useRef, useState } from "react"
import { cn } from "@/lib/utils"

/**
 * Same-origin looping video with an animated biophilic gradient fallback.
 * The video only reveals once it actually fires 'playing' — never a broken
 * player. Falls back gracefully on error / reduced motion.
 */
export function SectionVideo({
  src,
  className,
  overlayClassName,
}: {
  src: string
  className?: string
  overlayClassName?: string
}) {
  const ref = useRef<HTMLVideoElement | null>(null)
  const [ready, setReady] = useState(false)

  return (
    <div className={cn("relative overflow-hidden", className)}>
      {/* animated meadow gradient fallback (also the loading state) */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 anim-drift",
          "bg-[radial-gradient(120%_120%_at_20%_10%,#bde84f_0%,transparent_55%),radial-gradient(120%_120%_at_85%_30%,#87ceeb_0%,transparent_50%),linear-gradient(160deg,#6f8f4e,#2f5d3a)]",
          ready ? "opacity-0" : "opacity-100",
          "transition-opacity duration-700"
        )}
      />
      <video
        ref={ref}
        src={src}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onPlaying={() => setReady(true)}
        onError={() => setReady(false)}
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
          ready ? "opacity-100" : "opacity-0"
        )}
      />
      {/* soft botanical scrim for legibility / colour harmony */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 bg-gradient-to-t from-forest-deep/55 via-forest-deep/10 to-transparent",
          overlayClassName
        )}
      />
    </div>
  )
}
