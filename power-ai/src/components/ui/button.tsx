import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

/*
 * Conversion-Optimized button system.
 * The `cta` variant is the single loud primary action: high-contrast orange,
 * weighty shadow, hover color-shift + slight scale, active press. Everything
 * else is intentionally quieter so the eye lands on the CTA.
 */
const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all duration-150 outline-none focus-visible:ring-[3px] focus-visible:ring-ring/45 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        cta: "bg-accent text-accent-foreground shadow-[0_8px_24px_-6px_color-mix(in_srgb,var(--accent)_60%,transparent)] hover:bg-accent-hover hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-8px_color-mix(in_srgb,var(--accent)_70%,transparent)] active:translate-y-0 active:shadow-[0_4px_14px_-6px_color-mix(in_srgb,var(--accent)_60%,transparent)]",
        primary:
          "bg-primary text-primary-foreground hover:bg-primary/90 hover:-translate-y-0.5 shadow-sm active:translate-y-0",
        outline:
          "border border-border bg-card text-foreground hover:border-primary/40 hover:bg-muted",
        ghost: "text-foreground hover:bg-muted",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-5",
        sm: "h-9 px-4 text-sm",
        lg: "h-14 px-8 text-base",
        xl: "h-16 px-10 text-lg",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "cta",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "cta",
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
