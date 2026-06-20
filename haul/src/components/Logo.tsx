import { cn } from "@/lib/utils"

const PATH =
  "M 228 0 C 172.772 0 128 44.772 128 100 L 128 0 L 0 0 L 0 28 C 0 83.228 44.772 128 100 128 L 0 128 L 0 256 L 28 256 C 83.228 256 128 211.228 128 156 L 128 256 L 256 256 L 256 228 C 256 172.772 211.228 128 156 128 L 256 128 L 256 0 Z"

export function Logo({
  size = 40,
  glyph = "var(--color-acid)",
  square = "var(--color-ink)",
  className,
}: {
  size?: number
  glyph?: string
  square?: string
  className?: string
}) {
  return (
    <span
      className={cn(
        "inline-grid place-items-center border-[3px] border-ink shrink-0",
        className
      )}
      style={{ width: size, height: size, background: square }}
      aria-hidden
    >
      <svg
        viewBox="0 0 256 256"
        width={size * 0.6}
        height={size * 0.6}
        fill={glyph}
      >
        <path d={PATH} />
      </svg>
    </span>
  )
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <Logo size={40} />
      <span className="font-display text-2xl tracking-tight leading-none">
        HAUL<span className="text-red">!</span>
      </span>
    </span>
  )
}
