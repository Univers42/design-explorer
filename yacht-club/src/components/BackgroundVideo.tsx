import { motion } from "motion/react"

type Props = {
  blur: number
  duration: number
}

/**
 * Self-contained animated "ocean" background (deep teal → navy with slowly
 * drifting champagne/teal light and a fine grain). Keeps the spec's dynamic
 * blur behaviour via Framer Motion — blur(100px) when the fleet opens, etc.
 *
 * NOTE: the spec's Vimeo clip (id 1184061018) is embed-restricted and returns
 * "cannot be played with the current embed configuration" off its origin, so it
 * is replaced here. To use your own embeddable clip instead, drop an <iframe>/
 * <video> inside this wrapper (behind the scrim divs).
 */
export function BackgroundVideo({ blur, duration }: Props) {
  return (
    <motion.div
      className="fixed inset-0 z-0 overflow-hidden bg-[#05121a]"
      initial={false}
      animate={{ filter: `blur(${blur}px)` }}
      transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="ocean-base absolute inset-0" />
      <div className="ocean-glow ocean-glow-1 absolute" />
      <div className="ocean-glow ocean-glow-2 absolute" />
      <div className="ocean-grain absolute inset-0" />

      {/* Legibility scrim */}
      <div className="absolute inset-0 bg-black/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/45" />
    </motion.div>
  )
}
