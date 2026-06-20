/* Reusable Memphis decoration primitives — bold geometric confetti:
   circles, triangles, squiggles, zigzags, half-discs, dotted blobs.
   All pure inline SVG so the site stays self-contained. */

type ShapeProps = {
  className?: string
  color?: string
  size?: number
}

export function Squiggle({ className, color = "#ff2d95", size = 80 }: ShapeProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size / 3}
      viewBox="0 0 80 26"
      fill="none"
      aria-hidden
    >
      <path
        d="M2 13 Q11 1 20 13 T38 13 T56 13 T74 13"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function Triangle({ className, color = "#ffce5c", size = 56 }: ShapeProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 56 56" aria-hidden>
      <path d="M28 4 52 50 4 50Z" fill={color} stroke="#14110b" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  )
}

export function Circle({ className, color = "#2ec4b6", size = 48 }: ShapeProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <circle cx="24" cy="24" r="20" fill={color} stroke="#14110b" strokeWidth="3" />
    </svg>
  )
}

export function HalfDisc({ className, color = "#6a5acd", size = 56 }: ShapeProps) {
  return (
    <svg className={className} width={size} height={size / 2} viewBox="0 0 56 28" aria-hidden>
      <path d="M2 26 A26 26 0 0 1 54 26Z" fill={color} stroke="#14110b" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  )
}

export function Zigzag({ className, color = "#1cb0f6", size = 90 }: ShapeProps) {
  return (
    <svg className={className} width={size} height={size / 4} viewBox="0 0 90 22" fill="none" aria-hidden>
      <path
        d="M2 20 12 4 22 20 32 4 42 20 52 4 62 20 72 4 82 20"
        stroke={color}
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Cross({ className, color = "#ff7a1a", size = 40 }: ShapeProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden>
      <path d="M20 4v32M4 20h32" stroke={color} strokeWidth="6" strokeLinecap="round" />
    </svg>
  )
}

export function DottedBlob({ className, color = "#14110b", size = 70 }: ShapeProps) {
  const dots: { x: number; y: number }[] = []
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) dots.push({ x: 10 + c * 16, y: 10 + r * 16 })
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 70 70" aria-hidden>
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r="3" fill={color} />
      ))}
    </svg>
  )
}

export function Star({ className, color = "#ffc800", size = 48 }: ShapeProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 48 48" aria-hidden>
      <path
        d="M24 3 29 18 45 18 32 28 37 44 24 34 11 44 16 28 3 18 19 18Z"
        fill={color}
        stroke="#14110b"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  )
}
