import { useEffect } from "react"
import { AnimatePresence, motion } from "motion/react"
import { X } from "lucide-react"

// No stable video URL in the spec -> animated CSS-gradient "trailer" so the
// player is never broken. Pure synthwave loop.
export function Trailer({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose()
    if (open) {
      document.addEventListener("keydown", onKey)
      document.body.style.overflow = "hidden"
    }
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] grid place-items-center bg-[rgba(3,1,12,0.85)] p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Neo Museum trailer"
        >
          <motion.div
            initial={{ scale: 0.92, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 10 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="relative aspect-video w-full max-w-4xl overflow-hidden border border-[rgba(25,227,255,0.5)] shadow-[0_0_50px_rgba(25,227,255,0.35)]"
          >
            {/* animated synth bg */}
            <div className="absolute inset-0 bg-[linear-gradient(135deg,#ff2e97,#8a4dff_50%,#19e3ff)] [background-size:200%_200%] animate-[gradient_8s_ease_infinite]" />
            <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_-10%,rgba(255,228,107,0.5),transparent_50%)]" />
            {/* sun */}
            <div className="absolute left-1/2 top-[30%] size-40 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,#ffe46b,#ff7ac0_60%,transparent)] blur-[2px]" />
            {/* grid */}
            <div className="absolute inset-x-0 bottom-0 h-1/2 overflow-hidden">
              <div
                className="grid-horizon absolute inset-x-[-30%] bottom-0 h-[140%]"
              />
            </div>
            {/* scanlines */}
            <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.25)_3px,rgba(0,0,0,0.25)_4px)]" />

            <div className="relative grid h-full place-items-center text-center">
              <div>
                <p className="font-hud text-xs uppercase tracking-[0.4em] text-white/80">
                  ◈ TRANSMISSION ◈
                </p>
                <h3 className="mt-2 font-display text-4xl font-black uppercase text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)] md:text-6xl">
                  DEEP TIME IN NEON
                </h3>
                <p className="mt-3 font-hud text-sm uppercase tracking-[0.25em] text-white/85">
                  NOW SHOWING · ALL FIVE CHAPTERS
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="absolute right-3 top-3 grid size-10 cursor-pointer place-items-center border border-white/40 bg-black/30 text-white transition-colors hover:border-white hover:bg-black/50"
              aria-label="Close trailer"
            >
              <X className="size-5" />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
