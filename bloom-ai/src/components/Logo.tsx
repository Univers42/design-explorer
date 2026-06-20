import { cn } from "@/lib/utils"

/** Inline clay flower mark — puffy gradient petals, no external image. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={cn("size-9", className)} aria-hidden="true">
      <defs>
        <linearGradient id="bloomPetal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f472b6" />
          <stop offset="100%" stopColor="#7c3aed" />
        </linearGradient>
        <radialGradient id="bloomCore" cx="0.4" cy="0.35">
          <stop offset="0%" stopColor="#ffe08a" />
          <stop offset="100%" stopColor="#fdbcb4" />
        </radialGradient>
      </defs>
      {[0, 60, 120, 180, 240, 300].map((deg) => (
        <ellipse
          key={deg}
          cx="24"
          cy="13"
          rx="7.5"
          ry="11"
          fill="url(#bloomPetal)"
          transform={`rotate(${deg} 24 24)`}
          opacity="0.92"
        />
      ))}
      <circle cx="24" cy="24" r="7.5" fill="url(#bloomCore)" />
      <circle cx="21.5" cy="21.5" r="2.4" fill="#fff" opacity="0.8" />
    </svg>
  )
}
