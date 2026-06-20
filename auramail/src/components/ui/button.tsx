import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

/*
 * Brutalist button: 0px radius, 3px hard black border, solid offset shadow
 * (no blur), mechanical press that slams the shadow shut. Uppercase mono.
 */
const buttonVariants = cva(
  "group/btn relative inline-flex shrink-0 cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap border-[3px] border-black font-mono text-sm font-bold uppercase tracking-tight outline-none transition-[transform,box-shadow] duration-75 ease-linear focus-visible:ring-4 focus-visible:ring-black focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--paper)] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 shadow-[6px_6px_0_0_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0_0_#000] active:translate-x-[6px] active:translate-y-[6px] active:shadow-[0px_0px_0_0_#000]",
  {
    variants: {
      variant: {
        default: "bg-[var(--accent-yellow)] text-black",
        primary: "bg-[var(--accent-blue)] text-white",
        danger: "bg-[var(--accent-red)] text-white",
        ink: "bg-black text-[var(--accent-yellow)]",
        paper: "bg-white text-black",
      },
      size: {
        default: "h-12 px-6 py-2",
        sm: "h-10 px-4 text-xs",
        lg: "h-16 px-10 text-base",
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
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
