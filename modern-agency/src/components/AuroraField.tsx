import { cn } from "@/lib/utils"

/**
 * The signature Aurora UI background — a living mesh of complementary
 * northern-lights blobs that drift, scale and hue-rotate behind the page.
 * Pure CSS/SVG (no canvas, no external shader pkg) so it's robust and fast.
 */
export function AuroraField({
  className,
  grain = true,
}: {
  className?: string
  grain?: boolean
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        grain && "aurora-grain",
        className
      )}
    >
      <div className="aurora-field">
        <span className="aurora-blob b1" />
        <span className="aurora-blob b2" />
        <span className="aurora-blob b3" />
        <span className="aurora-blob b4" />
      </div>
    </div>
  )
}
