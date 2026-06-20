import { cn } from "@/lib/utils"

/** Abstract 4-quadrant curve mark (from spec), rendered with gold gradient
 *  fill + drop-shadow for tactile depth. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 256 256"
      className={cn("h-8 w-8", className)}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="logo-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff3c4" />
          <stop offset="0.45" stopColor="#ffd700" />
          <stop offset="1" stopColor="#c79a1f" />
        </linearGradient>
      </defs>
      <path
        fill="url(#logo-gold)"
        style={{ filter: "drop-shadow(0 1px 1px rgba(0,0,0,0.6))" }}
        d="M 0 128 C 70.692 128 128 185.308 128 256 L 64 256 C 64 220.654 35.346 192 0 192 Z M 256 192 C 220.654 192 192 220.654 192 256 L 128 256 C 128 185.308 185.308 128 256 128 Z M 128 0 C 128 70.692 70.692 128 0 128 L 0 64 C 35.346 64 64 35.346 64 0 Z M 192 0 C 192 35.346 220.654 64 256 64 L 256 128 C 185.308 128 128 70.692 128 0 Z"
      />
    </svg>
  )
}
