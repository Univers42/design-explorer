import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

/* Memphis Design buttons: thick black outline + hard offset shadow that the
   button presses into on :active. Loud, chunky, rounded Nunito caps. */
const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 border-[3px] border-ink font-extrabold uppercase tracking-wide whitespace-nowrap transition-all outline-none focus-visible:ring-4 focus-visible:ring-mhotpink focus-visible:ring-offset-2 focus-visible:ring-offset-paper disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5 active:translate-x-[6px] active:translate-y-[6px] active:shadow-none hover:-translate-x-[2px] hover:-translate-y-[2px]",
  {
    variants: {
      variant: {
        default:
          "bg-duogreen text-white [box-shadow:6px_6px_0_0_var(--ink)] hover:[box-shadow:9px_9px_0_0_var(--ink)]",
        pink:
          "bg-mhotpink text-white [box-shadow:6px_6px_0_0_var(--ink)] hover:[box-shadow:9px_9px_0_0_var(--ink)]",
        yellow:
          "bg-myellow text-ink [box-shadow:6px_6px_0_0_var(--ink)] hover:[box-shadow:9px_9px_0_0_var(--ink)]",
        blue:
          "bg-mblue text-white [box-shadow:6px_6px_0_0_var(--ink)] hover:[box-shadow:9px_9px_0_0_var(--ink)]",
        outline:
          "bg-white text-ink [box-shadow:6px_6px_0_0_var(--ink)] hover:[box-shadow:9px_9px_0_0_var(--ink)]",
        ghost:
          "border-transparent shadow-none hover:bg-myellow active:translate-x-0 active:translate-y-0",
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
