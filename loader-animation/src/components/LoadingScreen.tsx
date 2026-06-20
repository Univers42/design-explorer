import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"

const WORDS = ["Design", "Create", "Inspire"]

/**
 * Skeuomorphic re-imagining of the spec's LoadingScreen.
 * - Counts 000 -> 100 over 2.7s (requestAnimationFrame)
 * - Rotating serif words every 900ms (stops on last)
 * - Brass-framed counter, leather plate, glass progress rail
 * Calls onComplete() 400ms after hitting 100.
 */
export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0)
  const [wordIndex, setWordIndex] = useState(0)
  const onCompleteRef = useRef(onComplete)
  onCompleteRef.current = onComplete

  // Counter 000 -> 100 over 2.7s
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) {
      setProgress(100)
      const t = setTimeout(() => onCompleteRef.current(), 200)
      return () => clearTimeout(t)
    }
    const start = performance.now()
    let raf = 0
    const tick = (now: number) => {
      const pct = Math.min(((now - start) / 2700) * 100, 100)
      setProgress(pct)
      if (pct < 100) {
        raf = requestAnimationFrame(tick)
      } else {
        setTimeout(() => onCompleteRef.current(), 400)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  // Rotating words, stop at last
  useEffect(() => {
    const id = setInterval(() => {
      setWordIndex((i) => {
        if (i >= WORDS.length - 1) {
          clearInterval(id)
          return i
        }
        return i + 1
      })
    }, 900)
    return () => clearInterval(id)
  }, [])

  return (
    <motion.div
      className="grain fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      style={{
        backgroundColor: "#1b120a",
        backgroundImage:
          "radial-gradient(120% 80% at 50% -10%, rgba(201,164,76,0.18) 0%, rgba(201,164,76,0) 45%), linear-gradient(160deg,#3a2615 0%,#2c1c0e 30%,#25180b 60%,#160d06 100%)",
      }}
    >
      {/* Top-left engraved maker's mark */}
      <motion.div
        className="absolute left-7 top-7 flex items-center gap-2 md:left-12 md:top-12"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <span className="brass bevel-brass inline-flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold text-walnut">
          L
        </span>
        <span className="text-[11px] uppercase tracking-[0.34em] text-brass-light/80 md:text-xs">
          LoomKit Workshop
        </span>
      </motion.div>

      {/* Center: brass nameplate with rotating serif word */}
      <div className="relative flex flex-col items-center px-6">
        <div className="leather grain raise stitch relative flex min-w-[280px] items-center justify-center rounded-tactile px-10 py-8 md:min-w-[440px] md:px-16 md:py-12">
          <AnimatePresence mode="wait">
            <motion.span
              key={wordIndex}
              className="emboss-brass font-serif text-4xl italic text-brass-light md:text-6xl lg:text-7xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            >
              {WORDS[wordIndex]}
            </motion.span>
          </AnimatePresence>
        </div>
        <span className="mt-5 text-[10px] uppercase tracking-[0.4em] text-parchment/50">
          Hand-crafted loaders, loading
        </span>
      </div>

      {/* Bottom-right: brass odometer counter in a recessed well */}
      <motion.div
        className="absolute bottom-7 right-7 md:bottom-12 md:right-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <div className="brushed inset-well flex items-baseline gap-1 rounded-2xl px-4 py-2 md:px-6 md:py-3">
          <span className="emboss-brass font-mono text-5xl font-bold tabular-nums text-walnut md:text-7xl lg:text-8xl">
            {Math.round(progress).toString().padStart(3, "0")}
          </span>
          <span className="mb-1 text-sm font-semibold text-leather-dark md:text-base">%</span>
        </div>
      </motion.div>

      {/* Bottom edge: glass progress rail set in brass channel */}
      <div className="absolute bottom-0 left-0 right-0">
        <div
          className="h-[10px] w-full"
          style={{
            background:
              "linear-gradient(180deg,#6b4f33 0%,#3a2a18 100%)",
            boxShadow: "inset 0 3px 6px rgba(0,0,0,0.6)",
          }}
        >
          <motion.div
            className="h-full origin-left"
            style={{
              background:
                "linear-gradient(180deg,#fbeaad 0%,#f0cf78 30%,#d6ab4e 60%,#a87f2b 100%)",
              boxShadow:
                "0 0 12px rgba(244,217,138,0.6), inset 0 1px 0 rgba(255,255,255,0.7)",
            }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: progress / 100 }}
            transition={{ duration: 0.1, ease: "linear" }}
          />
        </div>
      </div>
    </motion.div>
  )
}
