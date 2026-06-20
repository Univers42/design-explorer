import * as React from "react"
import { motion, useReducedMotion } from "motion/react"
import { cn } from "@/lib/utils"

type SquishProps = React.ComponentProps<typeof motion.button> & {
  as?: "button" | "a"
  href?: string
}

/**
 * Tactile / deformable button: spring-physics press deformation.
 * scale 0.95 on press, bounce-back via cubic-bezier(0.34,1.56,0.64,1).
 */
export function Squish({ className, children, as = "button", ...props }: SquishProps) {
  const reduce = useReducedMotion()
  const Comp: any = as === "a" ? motion.a : motion.button
  return (
    <Comp
      className={cn("cursor-pointer select-none", className)}
      whileHover={reduce ? undefined : { scale: 1.03, y: -2 }}
      whileTap={reduce ? undefined : { scale: 0.94, y: 1 }}
      transition={{ type: "spring", stiffness: 320, damping: 18, mass: 0.7 }}
      {...props}
    >
      {children}
    </Comp>
  )
}
