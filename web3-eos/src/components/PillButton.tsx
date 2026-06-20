import type { ComponentProps, ReactNode } from "react"
import { cn } from "@/lib/utils"

type Props = ComponentProps<"a"> & {
  children: ReactNode
  /** "light" = white pill / black text, "dark" = black pill / white text */
  tone?: "light" | "dark"
}

/**
 * Spec's layered pill: a 0.6px white outer border ring, a blurred white
 * glow streak on the top edge, and an inner pill (black or white).
 */
export function PillButton({
  children,
  tone = "dark",
  className,
  ...props
}: Props) {
  return (
    <a
      {...props}
      className={cn(
        "pill-outer group inline-flex cursor-pointer transition-transform duration-200 hover:scale-[1.03] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-vapor-cyan)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a0014]",
        className
      )}
    >
      <span className="pill-glow" />
      <span
        className={cn(
          "relative z-[1] inline-flex items-center justify-center rounded-full px-[29px] py-[11px] text-sm font-medium transition-colors",
          tone === "dark"
            ? "bg-[#0a0014] text-white group-hover:bg-[#16002b]"
            : "bg-white text-[#0a0014] group-hover:bg-[#f1e6ff]"
        )}
      >
        {children}
      </span>
    </a>
  )
}
