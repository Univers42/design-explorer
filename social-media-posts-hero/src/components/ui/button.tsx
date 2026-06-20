import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

/* Sketch Hand-Drawn button: ink border, hard offset shadow, press-to-cover, hand font. */
const buttonVariants = cva(
  "press inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 font-hand font-bold whitespace-nowrap outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60 focus-visible:ring-offset-2 focus-visible:ring-offset-paper disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  {
    variants: {
      variant: {
        default:
          "wobble-pill ink-border-3 bg-primary text-primary-foreground ink-shadow",
        secondary:
          "wobble-pill ink-border-3 bg-secondary text-secondary-foreground ink-shadow",
        accentBlue:
          "wobble-pill ink-border-3 bg-accent text-accent-foreground ink-shadow",
        outline:
          "wobble-pill ink-border-3 bg-paper text-ink ink-shadow",
        paper:
          "wobble-pill ink-border-3 bg-card text-ink ink-shadow-sm",
        ghost:
          "wobble-pill text-ink hover:bg-muted",
        link: "text-primary marker-underline underline-offset-4",
      },
      size: {
        default: "h-12 px-6 text-lg",
        sm: "h-10 px-4 text-base",
        lg: "h-14 px-8 text-xl",
        icon: "size-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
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
