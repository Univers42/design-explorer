import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 font-pixel uppercase whitespace-nowrap cursor-pointer outline-none transition-all duration-150 active:translate-y-[2px] disabled:pointer-events-none disabled:opacity-50 focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-background [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 select-none",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground pixel-box pixel-box-shadow hover:brightness-110 hover:[box-shadow:6px_6px_0_0_var(--color-magenta)] active:[box-shadow:2px_2px_0_0_var(--color-magenta)]",
        magenta:
          "bg-magenta text-white pixel-box pixel-box-shadow hover:brightness-110 hover:[box-shadow:6px_6px_0_0_var(--color-primary)] active:[box-shadow:2px_2px_0_0_var(--color-primary)]",
        amber:
          "bg-amber text-black pixel-box pixel-box-shadow hover:brightness-110 hover:[box-shadow:6px_6px_0_0_var(--color-cyan)] active:[box-shadow:2px_2px_0_0_var(--color-cyan)]",
        outline:
          "bg-transparent text-primary pixel-box hover:bg-primary/10 [box-shadow:4px_4px_0_0_rgba(0,0,0,0.6)] active:[box-shadow:1px_1px_0_0_rgba(0,0,0,0.6)]",
        ghost:
          "bg-transparent text-foreground hover:bg-primary/10 hover:text-primary",
        destructive:
          "bg-destructive text-white pixel-box pixel-box-shadow hover:brightness-110",
        link: "text-primary underline-offset-4 hover:underline normal-case font-terminal text-base",
      },
      size: {
        default: "h-auto px-5 py-3 text-[10px] tracking-wider",
        sm: "h-auto px-3 py-2 text-[8px] tracking-wide",
        lg: "h-auto px-7 py-4 text-xs tracking-widest",
        xl: "h-auto px-9 py-5 text-sm tracking-widest",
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
