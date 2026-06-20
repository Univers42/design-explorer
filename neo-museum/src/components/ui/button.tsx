import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "relative inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 overflow-hidden font-hud text-xs uppercase tracking-[0.22em] whitespace-nowrap transition-all duration-150 outline-none focus-visible:ring-2 focus-visible:ring-[#19e3ff] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070417] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 active:translate-y-px",
  {
    variants: {
      variant: {
        // glossy neon-pink primary
        default:
          "gloss text-[#0a0420] bg-[linear-gradient(180deg,#ff7ac0,#ff2e97_55%,#c4106a)] border border-[#ff89c6] shadow-[0_0_18px_rgba(255,46,151,0.55),inset_0_1px_0_rgba(255,255,255,0.6)] hover:shadow-[0_0_30px_rgba(255,46,151,0.85)] hover:brightness-110",
        // cyan outline (HUD)
        outline:
          "text-[#d7fbff] bg-[rgba(25,227,255,0.06)] border border-[rgba(25,227,255,0.55)] shadow-[0_0_14px_rgba(25,227,255,0.3),inset_0_0_14px_rgba(25,227,255,0.06)] hover:bg-[rgba(25,227,255,0.14)] hover:shadow-[0_0_24px_rgba(25,227,255,0.6)]",
        // violet chrome secondary
        secondary:
          "gloss text-[#0a0420] bg-[linear-gradient(180deg,#cdb6ff,#8a4dff_55%,#5a2bbf)] border border-[#b79bff] shadow-[0_0_18px_rgba(138,77,255,0.5),inset_0_1px_0_rgba(255,255,255,0.55)] hover:brightness-110",
        ghost:
          "text-[#d7fbff] hover:bg-[rgba(25,227,255,0.1)] hover:text-white",
        link: "text-[#19e3ff] underline-offset-4 hover:underline",
        destructive:
          "text-white bg-[#ff2e97] hover:brightness-110",
      },
      size: {
        default: "h-11 px-6 py-2",
        sm: "h-9 px-4",
        lg: "h-14 px-9 text-sm",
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
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
