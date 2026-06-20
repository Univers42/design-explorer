import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "group relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full font-medium whitespace-nowrap transition-all duration-300 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/60 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:duration-300 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        // Animated gradient fill that shifts; lifts + glows on hover
        default:
          "grad-fill text-[#07060d] font-semibold shadow-[0_10px_40px_-12px_rgba(109,94,252,0.8)] hover:shadow-[0_18px_60px_-12px_rgba(45,226,255,0.85)] hover:-translate-y-0.5 active:translate-y-0",
        outline:
          "grad-border text-foreground hover:text-[#07060d] hover:-translate-y-0.5 before:absolute before:inset-0 before:-z-0 before:bg-[linear-gradient(120deg,var(--cyan),var(--violet),var(--magenta))] before:opacity-0 before:transition-opacity before:duration-300 hover:before:opacity-100 [&>*]:relative [&>*]:z-10",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-accent hover:-translate-y-0.5 border border-white/10",
        ghost: "hover:bg-white/5 text-foreground rounded-full",
        link: "text-cyan underline-offset-4 hover:underline rounded-none",
      },
      size: {
        default: "h-11 px-6 text-sm has-[>svg]:px-5",
        sm: "h-9 gap-1.5 px-4 text-sm has-[>svg]:px-3.5",
        lg: "h-13 px-8 text-base has-[>svg]:px-6",
        icon: "size-11",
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
  children,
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
    >
      {children}
    </Comp>
  )
}

export { Button, buttonVariants }
