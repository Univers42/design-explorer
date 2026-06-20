import { cn } from "@/lib/utils"

/**
 * Morphing liquid-glass blob field for any section.
 * Three SVG-free CSS blobs that continuously morph their border-radius
 * and drift — the ambient "liquid" layer behind glass surfaces.
 */
export function LiquidBg({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-0 -z-10 overflow-hidden",
        className
      )}
    >
      <div className="blob blob-1 left-[-8%] top-[-12%] h-[34rem] w-[34rem]" />
      <div className="blob blob-2 right-[-10%] top-[10%] h-[30rem] w-[30rem]" />
      <div className="blob blob-3 bottom-[-14%] left-[28%] h-[28rem] w-[28rem]" />
    </div>
  )
}
