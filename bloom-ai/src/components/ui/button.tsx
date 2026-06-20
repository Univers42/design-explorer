import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap font-display font-semibold outline-none clay-press disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  {
    variants: {
      variant: {
        grape: "clay-grape",
        bubble: "clay-bubble",
        light: "clay text-[color:var(--color-ink)]",
        pill: "clay-pill text-[color:var(--color-ink)]",
        ghost:
          "rounded-2xl text-[color:var(--color-ink)] hover:bg-white/60",
      },
      size: {
        default: "h-12 px-6 text-base rounded-2xl",
        sm: "h-10 px-4 text-sm rounded-xl",
        lg: "h-14 px-8 text-lg rounded-[1.4rem]",
        pill: "h-11 px-5 text-sm rounded-full",
        icon: "size-12 rounded-2xl",
        "icon-sm": "size-10 rounded-xl",
      },
    },
    defaultVariants: {
      variant: "grape",
      size: "default",
    },
  }
)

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
