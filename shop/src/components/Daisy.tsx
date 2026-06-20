import { cn } from "@/lib/utils"

/** Inline SVG daisy — the brand mark, used as decoration throughout. */
export function Daisy({
  className,
  petal = "#fbfaf3",
  heart = "#f2c14e",
  stroke = "rgba(47,93,58,0.18)",
}: {
  className?: string
  petal?: string
  heart?: string
  stroke?: string
}) {
  const petals = Array.from({ length: 12 })
  return (
    <svg viewBox="0 0 100 100" className={cn(className)} aria-hidden="true">
      <g transform="translate(50 50)">
        {petals.map((_, i) => (
          <ellipse
            key={i}
            cx="0"
            cy="-28"
            rx="8"
            ry="20"
            fill={petal}
            stroke={stroke}
            strokeWidth="1"
            transform={`rotate(${(360 / petals.length) * i})`}
          />
        ))}
        <circle cx="0" cy="0" r="14" fill={heart} />
        <circle cx="0" cy="0" r="14" fill="url(#daisyDots)" opacity="0.5" />
      </g>
      <defs>
        <pattern id="daisyDots" width="4" height="4" patternUnits="userSpaceOnUse">
          <circle cx="1.4" cy="1.4" r="0.9" fill="#b5871f" />
        </pattern>
      </defs>
    </svg>
  )
}

/** A small leaf/sprig used as a textual ornament. */
export function Sprig({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 24" className={cn(className)} aria-hidden="true">
      <path
        d="M2 12 C 18 4, 46 4, 62 12 C 46 20, 18 20, 2 12 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M2 12 H 62" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}
