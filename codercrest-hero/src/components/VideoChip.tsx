import { useEffect, useRef } from "react"

type Props = {
  src: string
  size?: number
  ring?: "ai" | "ok"
  label?: string
}

/**
 * Circular auto-playing video chip (the "human" / "AI" cells in the hero line).
 * Same-origin mp4 (downloaded in the Docker build) so it always plays.
 */
export function VideoChip({ src, size = 72, ring = "ai", label }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    videoRef.current?.play().catch(() => {})
  }, [])

  const ringColor =
    ring === "ok" ? "rgba(16,185,129,0.55)" : "rgba(99,102,241,0.6)"
  const glow =
    ring === "ok" ? "rgba(16,185,129,0.30)" : "rgba(99,102,241,0.35)"

  return (
    <span
      aria-label={label}
      className="inline-block rounded-full overflow-hidden align-middle"
      style={{
        width: `clamp(48px, 10vw, ${size}px)`,
        height: `clamp(48px, 10vw, ${size}px)`,
        flexShrink: 0,
        boxShadow: `0 0 0 2px ${ringColor}, 0 8px 30px ${glow}`,
      }}
    >
      <video
        ref={videoRef}
        src={src}
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
        style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
      />
    </span>
  )
}
