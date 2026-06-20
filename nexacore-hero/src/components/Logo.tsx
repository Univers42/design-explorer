import { cn } from "@/lib/utils"

/** Brass-rivet emblem: a machined dial badge. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span
        className="grad-brass sk-gloss tex-noise relative grid size-9 place-items-center rounded-full sk-raised"
        aria-hidden="true"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke="#3a2a10" strokeWidth="1.6" opacity="0.6" />
          <path
            d="M12 4v4M12 16v4M4 12h4M16 12h4"
            stroke="#2c1f0c"
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.75"
          />
          <circle cx="12" cy="12" r="3" fill="#2c1f0c" opacity="0.85" />
          <circle cx="12" cy="12" r="1.1" fill="#f3d79f" />
        </svg>
      </span>
      <span className="font-display text-[1.35rem] font-bold leading-none tracking-tight text-foreground sk-engrave">
        NexaCore
      </span>
    </span>
  )
}
