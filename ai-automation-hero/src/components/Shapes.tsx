/* Memphis geometric decoration primitives — inline SVG, hard black strokes. */

const INK = "#14121f"

type ShapeProps = {
  className?: string
  color?: string
  size?: number
}

export function Squiggle({ className, color = "#ff5d9e", size = 90 }: ShapeProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size / 3}
      viewBox="0 0 120 40"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 20 C 16 2, 28 38, 40 20 S 64 2, 76 20 S 100 38, 116 20"
        stroke={color}
        strokeWidth="7"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function Triangle({ className, color = "#ffd23f", size = 70 }: ShapeProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
    >
      <path d="M50 8 L92 88 L8 88 Z" fill={color} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
    </svg>
  )
}

export function Circle({ className, color = "#2ec4b6", size = 60 }: ShapeProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="50" cy="50" r="42" fill={color} stroke={INK} strokeWidth="6" />
    </svg>
  )
}

export function DottedCircle({ className, color = "#4d6cfa", size = 70 }: ShapeProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="50"
        cy="50"
        r="42"
        fill="none"
        stroke={color}
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray="2 16"
      />
    </svg>
  )
}

export function Cross({ className, color = "#ff7a45", size = 50 }: ShapeProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
    >
      <path d="M50 10 V90 M10 50 H90" stroke={color} strokeWidth="11" strokeLinecap="round" />
    </svg>
  )
}

export function Zigzag({ className, color = "#9b5de5", size = 110 }: ShapeProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size / 4}
      viewBox="0 0 160 40"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 30 L24 10 L44 30 L64 10 L84 30 L104 10 L124 30 L144 10"
        stroke={color}
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function HalfCircle({ className, color = "#ffd23f", size = 80 }: ShapeProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size / 2}
      viewBox="0 0 100 50"
      fill="none"
      aria-hidden="true"
    >
      <path d="M4 48 A46 46 0 0 1 96 48 Z" fill={color} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
    </svg>
  )
}

export function Diamond({ className, color = "#2ec4b6", size = 56 }: ShapeProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
    >
      <path d="M50 6 L94 50 L50 94 L6 50 Z" fill={color} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
    </svg>
  )
}
