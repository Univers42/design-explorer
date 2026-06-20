/* Decorative organic SVG leaf used across sections. Pure CSS/SVG, no external assets. */
export function LeafMark({
  className,
  fill = "currentColor",
}: {
  className?: string
  fill?: string
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M52 8C30 8 12 22 12 44c0 5 1 9 3 12C20 38 34 26 50 22 36 30 24 42 19 58c4 2 9 2 13 1C50 54 58 34 56 12c0-2-2-4-4-4Z"
        fill={fill}
      />
      <path
        d="M40 18C30 28 22 40 18 56"
        stroke="rgba(255,255,255,0.5)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  )
}
