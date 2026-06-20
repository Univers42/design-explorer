"use client"

import { useEffect, useState, type ReactNode } from "react"
import { motion, useAnimationControls } from "motion/react"
import useMeasure from "react-use-measure"
import { cn } from "@/lib/utils"

type Props = {
  children: ReactNode
  /** seconds per full loop */
  duration?: number
  gap?: number
  reverse?: boolean
  className?: string
}

/**
 * InfiniteSlider — scrolls its children horizontally forever.
 * Uses react-use-measure to read the rendered width of one set of children,
 * then animates a duplicated track by exactly that distance with motion/react
 * for a perfectly seamless loop. Pauses on hover; respects reduced motion.
 */
export function InfiniteSlider({
  children,
  duration = 28,
  gap = 64,
  reverse = false,
  className,
}: Props) {
  const [ref, { width }] = useMeasure()
  const controls = useAnimationControls()
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    if (!width) return

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (prefersReduced) {
      controls.set({ x: 0 })
      return
    }

    const distance = width + gap
    const from = reverse ? -distance : 0
    const to = reverse ? 0 : -distance

    controls.set({ x: from })
    controls.start({
      x: to,
      transition: {
        duration: hovered ? duration * 3 : duration,
        ease: "linear",
        repeat: Infinity,
      },
    })
  }, [width, gap, duration, reverse, hovered, controls])

  return (
    <div
      className={cn("marquee-mask overflow-hidden", className)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <motion.div className="flex w-max" style={{ gap }} animate={controls}>
        <div ref={ref} className="flex shrink-0 items-center" style={{ gap }}>
          {children}
        </div>
        <div className="flex shrink-0 items-center" style={{ gap }} aria-hidden>
          {children}
        </div>
      </motion.div>
    </div>
  )
}
