import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

/**
 * Neubrutalist button: hard 3px black border, hard offset shadow (no blur),
 * sharp corners, bold uppercase label, and a tactile "press into the shadow"
 * interaction on hover/active.
 */
const buttonVariants = cva(
  "nb-press inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-none border-[3px] border-ink font-display font-extrabold uppercase tracking-tight outline-none transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
  {
    variants: {
      variant: {
        default: "bg-yellow text-ink shadow-[6px_6px_0_0_var(--color-ink)]",
        ink: "bg-ink text-paper shadow-[6px_6px_0_0_var(--color-pink)]",
        pink: "bg-pink text-ink shadow-[6px_6px_0_0_var(--color-ink)]",
        cyan: "bg-cyan text-ink shadow-[6px_6px_0_0_var(--color-ink)]",
        lime: "bg-lime text-ink shadow-[6px_6px_0_0_var(--color-ink)]",
        outline: "bg-paper text-ink shadow-[6px_6px_0_0_var(--color-ink)]",
      },
      size: {
        default: "h-12 px-6 text-sm",
        sm: "h-10 px-4 text-xs",
        lg: "h-14 px-8 text-base",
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
