import { cn } from "@/lib/utils"

type Spark = { top: string; left: string; size: number; delay: number; color: string }

const SPARKS: Spark[] = [
  { top: "8%", left: "12%", size: 18, delay: 0, color: "#00f0ff" },
  { top: "22%", left: "84%", size: 14, delay: 0.6, color: "#ff4ecd" },
  { top: "62%", left: "6%", size: 22, delay: 1.1, color: "#5cffd6" },
  { top: "78%", left: "72%", size: 16, delay: 0.3, color: "#ff4ecd" },
  { top: "40%", left: "48%", size: 12, delay: 1.6, color: "#9d4bff" },
  { top: "14%", left: "60%", size: 20, delay: 0.9, color: "#00f0ff" },
  { top: "88%", left: "30%", size: 14, delay: 2.0, color: "#5cffd6" },
]

/** Decorative 4-point sparkle stars (purely visual). */
export function Sparkles({ className }: { className?: string }) {
  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden>
      {SPARKS.map((s, i) => (
        <Star key={i} {...s} />
      ))}
    </div>
  )
}

export function Star({
  top,
  left,
  size,
  delay,
  color,
}: {
  top?: string
  left?: string
  size: number
  delay?: number
  color: string
}) {
  return (
    <svg
      className="twinkle absolute"
      style={{ top, left, width: size, height: size, animationDelay: `${delay ?? 0}s` }}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <path
        d="M12 0c.7 6 5.3 10.6 11.3 11.3C17.3 12 12.7 16.6 12 22.6 11.3 16.6 6.7 12 0.7 11.3 6.7 10.6 11.3 6 12 0Z"
        fill={color}
        style={{ filter: `drop-shadow(0 0 6px ${color})` }}
      />
    </svg>
  )
}
