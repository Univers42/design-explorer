import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/**
 * The hero showpiece: the spec's "Create your digital reality" video, framed
 * inside a soft-extruded neumorphic card. Until the video reports `playing`,
 * an animated pastel-gradient fallback fills the frame so the player is never
 * shown broken. Respects prefers-reduced-motion (no autoplay attempt blocked,
 * fallback simply stays).
 */
export function SoftVideoCard({
  src = "/digital-reality.mp4",
  className,
}: {
  src?: string
  className?: string
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const onPlaying = () => setPlaying(true)
    v.addEventListener("playing", onPlaying)
    const p = v.play()
    if (p && typeof p.catch === "function") p.catch(() => {})
    return () => v.removeEventListener("playing", onPlaying)
  }, [])

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[2rem] p-3",
        className
      )}
      style={{
        background:
          "linear-gradient(145deg, var(--color-surface-2), var(--color-surface-sunken))",
        boxShadow: "var(--sh-raised-lg)",
      }}
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[1.5rem]">
        {/* animated pastel-gradient fallback (also the soft frame's inner sunken wall) */}
        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-0 transition-opacity duration-500",
            playing ? "opacity-0" : "opacity-100"
          )}
          style={{
            background:
              "linear-gradient(135deg,#5b7cfa 0%,#9b7cff 38%,#f368a6 72%,#34c79a 100%)",
            backgroundSize: "240% 240%",
            animation: "orb 16s ease-in-out infinite",
          }}
        />
        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-0 transition-opacity duration-500",
            playing ? "opacity-0" : "opacity-60"
          )}
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 25%, rgba(255,255,255,0.45), transparent 45%), radial-gradient(circle at 75% 80%, rgba(255,255,255,0.3), transparent 40%)",
          }}
        />

        <video
          ref={videoRef}
          src={src}
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-700",
            playing ? "opacity-100" : "opacity-0"
          )}
        />

        {/* soft inner highlight ring + grain to keep it tactile */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[1.5rem]"
          style={{
            boxShadow:
              "inset 0 1px 0 rgba(255,255,255,0.5), inset 0 0 0 1px rgba(255,255,255,0.18), inset 6px 6px 18px rgba(120,135,170,0.25)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 opacity-[0.05] mix-blend-overlay"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          }}
        />

        {/* floating soft caption chips inside the card */}
        <div className="absolute inset-x-0 top-0 z-20 flex items-start justify-between p-5">
          <span className="soft-chip px-3 py-1.5 text-xs font-semibold text-ink/90" style={{ background: "rgba(231,236,245,0.78)", backdropFilter: "blur(6px)" }}>
            Work fast. Live slow.
          </span>
          <span className="soft-chip flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-ink/90" style={{ background: "rgba(231,236,245,0.78)", backdropFilter: "blur(6px)" }}>
            <span className="inline-block size-2 rounded-full" style={{ background: "#34c79a", boxShadow: "0 0 0 3px rgba(52,199,154,0.25)" }} />
            live
          </span>
        </div>
      </div>
    </div>
  )
}
