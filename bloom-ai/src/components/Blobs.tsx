/**
 * Slow-drifting clay blobs — soft pastel puffs that float behind content.
 * Decorative only; respects prefers-reduced-motion via the global rule.
 */
export function Blobs() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-[5] overflow-hidden">
      <div className="clay-tint clay-grape absolute -left-16 top-24 size-56 rounded-[45%] opacity-70 blur-[2px] animate-[blob_18s_ease-in-out_infinite]" />
      <div className="clay-tint clay-peach absolute right-[-3rem] top-44 size-44 rounded-[42%] opacity-80 animate-[blob_22s_ease-in-out_infinite]" style={{ animationDelay: "-4s" }} />
      <div className="clay-tint clay-mint absolute left-1/3 bottom-10 size-40 rounded-[48%] opacity-70 animate-[blob_20s_ease-in-out_infinite]" style={{ animationDelay: "-9s" }} />
      <div className="clay-tint clay-lemon absolute right-1/4 bottom-32 size-28 rounded-[44%] opacity-75 animate-[float_9s_ease-in-out_infinite]" />
    </div>
  )
}
