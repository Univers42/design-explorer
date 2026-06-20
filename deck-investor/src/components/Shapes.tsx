import { cn } from "@/lib/utils"

const FILL: Record<string, string> = {
  red: "bg-red",
  blue: "bg-blue",
  yellow: "bg-yellow",
  ink: "bg-ink",
  cream: "bg-cream",
}

/** Solid circle with hard border. */
export function Circle({
  color = "red",
  className,
}: {
  color?: keyof typeof FILL
  className?: string
}) {
  return (
    <span
      aria-hidden
      className={cn("block rounded-full border-2 border-ink", FILL[color], className)}
    />
  )
}

/** Square with hard border. */
export function Square({
  color = "blue",
  className,
}: {
  color?: keyof typeof FILL
  className?: string
}) {
  return (
    <span
      aria-hidden
      className={cn("block border-2 border-ink", FILL[color], className)}
    />
  )
}

/** Half-circle (the classic Bauhaus arch). */
export function HalfCircle({
  color = "yellow",
  className,
}: {
  color?: keyof typeof FILL
  className?: string
}) {
  return (
    <span
      aria-hidden
      className={cn("block half-top border-2 border-ink", FILL[color], className)}
    />
  )
}

/** Triangle via SVG so the hard border stays crisp. */
export function Triangle({
  color = "#d02020",
  className,
}: {
  color?: string
  className?: string
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      className={className}
      preserveAspectRatio="none"
    >
      <polygon
        points="50,4 96,96 4,96"
        fill={color}
        stroke="#121212"
        strokeWidth="5"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** Section eyebrow tag — color block + uppercase mono label. */
export function Eyebrow({
  children,
  color = "red",
  className,
}: {
  children: React.ReactNode
  color?: keyof typeof FILL
  className?: string
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 border-2 border-ink bg-cream px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-widest shadow-hard-sm",
        className
      )}
    >
      <span className={cn("h-3 w-3 rounded-full border border-ink", FILL[color])} />
      {children}
    </span>
  )
}
