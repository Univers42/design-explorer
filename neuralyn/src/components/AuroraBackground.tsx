import { cn } from "@/lib/utils"

/**
 * The signature "Gradient Mesh / Aurora Evolved" backdrop.
 * Layers: flowing radial mesh + conic prismatic screen layer +
 * individual floating aurora blobs + fine grain. Purely decorative.
 */
export function AuroraBackground({
  className,
  blobs = true,
}: {
  className?: string
  blobs?: boolean
}) {
  return (
    <div
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
    >
      <div className="aurora-mesh" />
      <div className="aurora-prism" />
      {blobs && (
        <>
          <div
            className="aurora-blob animate-float"
            style={{
              width: "38vw",
              height: "38vw",
              top: "-8%",
              left: "-6%",
              background: "var(--color-aurora-violet)",
              opacity: 0.5,
            }}
          />
          <div
            className="aurora-blob animate-float"
            style={{
              width: "32vw",
              height: "32vw",
              top: "10%",
              right: "-8%",
              background: "var(--color-aurora-cyan)",
              opacity: 0.45,
              animationDelay: "1.5s",
            }}
          />
          <div
            className="aurora-blob animate-float"
            style={{
              width: "30vw",
              height: "30vw",
              bottom: "-12%",
              left: "30%",
              background: "var(--color-aurora-magenta)",
              opacity: 0.4,
              animationDelay: "3s",
            }}
          />
        </>
      )}
      {/* fine grain + vignette so text stays readable */}
      <div className="absolute inset-0 grain opacity-40" />
      <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_0%,transparent_30%,var(--color-bg)_88%)]" />
    </div>
  )
}
