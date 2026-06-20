import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

// Swiss Modernism 2.0 buttons: zero radius, hairline ink borders,
// hard offset-block "shadow", mono uppercase labels, instant inversions.
const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2.5 rounded-none font-mono text-[0.72rem] font-semibold uppercase tracking-[0.18em] whitespace-nowrap transition-all duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] outline-none cursor-pointer disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        solid:
          "border border-ink bg-ink text-paper hover:bg-accent hover:border-accent hover:text-accent-ink",
        accent:
          "border border-accent bg-accent text-accent-ink hover:bg-ink hover:border-ink hover:text-paper",
        outline:
          "border border-ink bg-transparent text-ink hover:bg-ink hover:text-paper",
        ghost:
          "border border-transparent bg-transparent text-ink hover:border-ink",
        link: "h-auto p-0 border-0 text-ink underline underline-offset-4 decoration-1 hover:text-accent",
      },
      size: {
        default: "h-12 px-7",
        sm: "h-10 px-5 text-[0.66rem]",
        lg: "h-14 px-9 text-[0.78rem]",
        icon: "size-12",
      },
    },
    defaultVariants: {
      variant: "solid",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "solid",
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
