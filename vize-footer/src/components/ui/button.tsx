import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

/* Neumorphic button — soft extruded clay that physically sinks on press.
   No hard borders; depth comes from the dual-shadow utilities in index.css. */
const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-2xl text-sm font-semibold whitespace-nowrap select-none transition-all outline-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "neu-accent text-white",
        soft: "neu-press text-ink hover:text-accent",
        inset: "neu-inset text-ink-soft hover:text-ink",
        ghost:
          "text-ink-soft hover:text-accent hover:neu-sm bg-transparent rounded-xl",
      },
      size: {
        default: "h-12 px-7",
        sm: "h-10 px-5 rounded-xl text-[13px]",
        lg: "h-14 px-9 text-base",
        icon: "size-12 rounded-2xl",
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
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
