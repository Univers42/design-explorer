import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-none font-mono text-sm font-bold uppercase tracking-[0.12em] whitespace-nowrap outline-none press disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 focus-visible:ring-4 focus-visible:ring-red focus-visible:ring-offset-2 focus-visible:ring-offset-paper",
  {
    variants: {
      variant: {
        default:
          "border-brutal bg-yellow text-ink shadow-brutal hover:bg-red hover:text-paper",
        red: "border-brutal bg-red text-paper shadow-brutal hover:bg-ink",
        blue: "border-brutal bg-blue text-paper shadow-brutal hover:bg-ink",
        ink: "border-brutal bg-ink text-paper shadow-brutal-white hover:bg-red",
        outline:
          "border-brutal bg-paper text-ink shadow-brutal hover:bg-yellow",
        ghost:
          "border-brutal-2 bg-transparent text-ink hover:bg-ink hover:text-paper",
        link: "underline decoration-2 underline-offset-4 hover:bg-yellow",
      },
      size: {
        default: "h-12 px-6 py-2",
        sm: "h-10 px-4",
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
