import { useScrollProgress } from "@/lib/useParallax"

/** Reading-progress / chapter indicator — a Parallax-Storytelling staple. */
export function ProgressBar() {
  const progress = useScrollProgress()
  return (
    <div
      className="fixed inset-x-0 top-0 z-[60] h-0.5 bg-transparent"
      role="progressbar"
      aria-label="Reading progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress * 100)}
    >
      <div
        className="h-full origin-left bg-gradient-to-r from-accent to-[#d68c48]"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  )
}
