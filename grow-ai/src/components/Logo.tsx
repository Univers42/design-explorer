import { cn } from "@/lib/utils"

/** Inline SVG brand mark + wordmark (no binary asset → never a broken image). */
export function Logo({ className }: { className?: string }) {
  return (
    <a
      href="#top"
      aria-label="Grow home"
      className={cn(
        "inline-flex items-center gap-2.5 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring/60",
        className
      )}
    >
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="grow-mark" x1="4" y1="28" x2="28" y2="4">
            <stop offset="0%" stopColor="#3A7BBF" />
            <stop offset="100%" stopColor="#A78BFA" />
          </linearGradient>
        </defs>
        <path
          d="M16 29C16 21 11 17 4 16c7-1 12-5 12-13 0 8 5 12 12 13-7 1-12 5-12 13Z"
          fill="url(#grow-mark)"
        />
      </svg>
      <span className="text-[19px] font-semibold tracking-tight text-foreground">
        Grow
      </span>
    </a>
  )
}
