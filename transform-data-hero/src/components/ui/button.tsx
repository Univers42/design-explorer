import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

/* Vibrant & Block-based button: chunky 3px border, hard offset shadow,
   snaps on hover/press. Variants map to the neon palette. */
const buttonVariants = cva("btn-block disabled:pointer-events-none disabled:opacity-50", {
  variants: {
    variant: {
      default: "bg-[var(--color-neon)] text-[var(--color-ink)] hover:bg-[var(--color-neon-deep)] hover:text-white",
      ink: "bg-[var(--color-ink)] text-white hover:bg-[#1c1c24]",
      grape: "bg-[var(--color-grape)] text-white hover:bg-[var(--color-grape-deep)]",
      pink: "bg-[var(--color-pink)] text-white",
      cyan: "bg-[var(--color-cyan)] text-[var(--color-ink)]",
      sun: "bg-[var(--color-sun)] text-[var(--color-ink)]",
      paper: "bg-white text-[var(--color-ink)]",
    },
    size: {
      default: "h-12 px-6 text-[15px]",
      sm: "h-10 px-4 text-sm rounded-xl",
      lg: "h-14 px-8 text-lg",
      icon: "h-12 w-12 rounded-xl",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
})

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
