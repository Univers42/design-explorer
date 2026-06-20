import { motion } from "motion/react"
import { cn } from "@/lib/utils"

/* Per-word blur/fade/rise reveal — from the product spec. */
export function BlurText({
  text,
  className,
  delayStep = 0.1,
  startDelay = 0,
}: {
  text: string
  className?: string
  delayStep?: number
  startDelay?: number
}) {
  const words = text.split(" ")
  return (
    <span className={cn("inline-flex flex-wrap justify-center", className)}>
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          className="mr-[0.25em] inline-block"
          initial={{ filter: "blur(10px)", opacity: 0, y: 50 }}
          animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
          transition={{
            duration: 0.35,
            delay: startDelay + i * delayStep,
            ease: [0.2, 0.7, 0.2, 1],
          }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  )
}
