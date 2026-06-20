import { cn } from "@/lib/utils"

/**
 * The signature "Gradient Mesh / Aurora Evolved" background:
 * four complementary radial blobs blended on `screen`, each drifting
 * and hue-rotating on its own 16-28s loop to create a flowing
 * northern-lights mesh.
 */
export function AuroraMesh({ className }: { className?: string }) {
  return (
    <div className={cn("aurora-mesh", className)} aria-hidden="true">
      <span className="aurora-blob b1" />
      <span className="aurora-blob b2" />
      <span className="aurora-blob b3" />
      <span className="aurora-blob b4" />
    </div>
  )
}
