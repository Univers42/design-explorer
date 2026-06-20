import { cn } from "@/lib/utils"

/**
 * The signature "Aurora UI" background: large, blurred, screen-blended
 * gradient blobs that drift and morph like the northern lights.
 * Drop it (absolute) inside any relatively-positioned section.
 */
export function AuroraField({ className }: { className?: string }) {
  return (
    <div className={cn("aurora-field", className)} aria-hidden="true">
      <div className="aurora-blob b1" />
      <div className="aurora-blob b2" />
      <div className="aurora-blob b3" />
      <div className="aurora-blob b4" />
      <div className="aurora-blob b5" />
    </div>
  )
}
