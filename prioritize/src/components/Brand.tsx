import { cn } from "@/lib/utils"

/** Brand mark — three staggered building blocks stepping up bottom-left -> top-right. */
export function BrandMark({
  className,
  fill = "#2563EB",
}: {
  className?: string
  fill?: string
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      fill="none"
      className={cn("w-8 h-8", className)}
      aria-hidden="true"
    >
      <path
        d="M 64 256 L 0 256 L 0 192 L 64 192 Z M 160 256 L 96 256 L 96 160 L 0 160 L 0 96 L 160 96 Z M 256 256 L 192 256 L 192 64 L 0 64 L 0 0 L 256 0 Z"
        fill={fill}
      />
    </svg>
  )
}
