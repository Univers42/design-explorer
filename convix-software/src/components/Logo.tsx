import { cn } from "@/lib/utils"

/* Convix mark — orange 8-petal flower (spec): 8 circles at radius 10 around
   centre (16,16) plus a centre circle, all r=3.5, viewBox 32x32. */
export function Logo({ className }: { className?: string }) {
  const cx = 16
  const cy = 16
  const r = 10
  const petals = Array.from({ length: 8 }, (_, i) => {
    const a = (i / 8) * Math.PI * 2
    return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r }
  })
  return (
    <svg
      viewBox="0 0 32 32"
      className={cn("text-[#ef4d23]", className)}
      fill="currentColor"
      aria-hidden="true"
    >
      {petals.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={3.5} />
      ))}
      <circle cx={cx} cy={cy} r={3.5} />
    </svg>
  )
}
