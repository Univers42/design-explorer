import { useEffect, useRef, useState } from "react"
import { Plus } from "lucide-react"
import { cn } from "@/lib/utils"

/**
 * Organic video cell. Autoplaying, looped, muted clip streamed from the source.
 * Until it actually fires `playing`, a breathing bioluminescent gradient covers
 * the area so a slow/blocked clip never shows a broken player. On hover the clip
 * scales (cubic-bezier(0.33,1,0.68,1)), a dark overlay fades in, a centred "+"
 * pops in, and white L-shaped corner brackets frame the cell.
 */
export function OrganicVideo({
  src,
  className,
  rounded = "rounded-cell",
  fallbackHue = "from-chloro/30 via-biolum/20 to-bloom/25",
}: {
  src: string
  className?: string
  rounded?: string
  fallbackHue?: string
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
    <div className={cn("group/vid relative overflow-hidden", rounded, className)}>
      {/* breathing organic gradient fallback */}
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 bg-gradient-to-br transition-opacity duration-700",
          fallbackHue,
          playing ? "opacity-0" : "opacity-100"
        )}
      >
        <div className="absolute -left-8 top-1/4 size-32 rounded-full bg-spore/30 blur-2xl breathe" />
        <div className="absolute bottom-1/4 right-0 size-40 rounded-full bg-biolum/20 blur-3xl breathe [animation-delay:1.5s]" />
      </div>

      <video
        ref={ref}
        src={src}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        crossOrigin="anonymous"
        aria-hidden="true"
        className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.33,1,0.68,1)] group-hover/vid:scale-[1.08]"
      />

      {/* hover dark overlay */}
      <div className="pointer-events-none absolute inset-0 bg-black/25 opacity-0 transition-opacity duration-[400ms] group-hover/vid:opacity-100" />

      {/* centre + */}
      <div className="pointer-events-none absolute inset-0 grid place-items-center">
        <div className="grid size-[70px] scale-[0.7] place-items-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover/vid:scale-100 group-hover/vid:opacity-100">
          <Plus className="size-7" strokeWidth={2.4} />
        </div>
      </div>

      {/* L-shaped corner brackets, 15px inset */}
      <Corner className="left-[15px] top-[15px] border-l-[1.5px] border-t-[1.5px]" />
      <Corner className="right-[15px] top-[15px] border-r-[1.5px] border-t-[1.5px]" />
      <Corner className="bottom-[15px] left-[15px] border-b-[1.5px] border-l-[1.5px]" />
      <Corner className="bottom-[15px] right-[15px] border-b-[1.5px] border-r-[1.5px]" />
    </div>
  )
}

function Corner({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "pointer-events-none absolute size-3 border-white/90 opacity-0 transition-opacity duration-[400ms] group-hover/vid:opacity-100",
        className
      )}
    />
  )
}
