import { cn } from "@/lib/utils"

/* Hand-drawn SVG doodle library — every line is wobbly + drawn with stroke caps round. */

export function ScribbleUnderline({ className }: { className?: string }) {
  return (
    <svg
      className={cn("pointer-events-none", className)}
      viewBox="0 0 300 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 14 C 60 6, 120 20, 180 11 S 280 6, 296 15"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M16 20 C 80 14, 150 24, 220 17 S 286 14, 292 20"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  )
}

export function CircleScribble({ className }: { className?: string }) {
  return (
    <svg
      className={cn("pointer-events-none", className)}
      viewBox="0 0 220 120"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M110 10 C 40 8, 12 38, 14 62 C 16 96, 70 112, 118 110 C 180 108, 210 80, 206 54 C 202 24, 150 8, 96 14"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        className="scribble-draw"
      />
    </svg>
  )
}

export function CurvyArrow({ className }: { className?: string }) {
  return (
    <svg
      className={cn("pointer-events-none", className)}
      viewBox="0 0 120 90"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M14 12 C 50 4, 96 18, 96 56"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path
        d="M78 46 L 97 60 L 110 40"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Sparkle({ className }: { className?: string }) {
  return (
    <svg
      className={cn("pointer-events-none", className)}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M20 3 C 21 14, 26 19, 37 20 C 26 21, 21 26, 20 37 C 19 26, 14 21, 3 20 C 14 19, 19 14, 20 3 Z"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  )
}

export function StarDoodle({ className }: { className?: string }) {
  return (
    <svg
      className={cn("pointer-events-none", className)}
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M22 4 L27 17 L41 18 L30 27 L34 41 L22 33 L10 41 L14 27 L3 18 L17 17 Z"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  )
}

/* Sticky tape strip — slap it on a corner */
export function Tape({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "h-7 w-20 bg-secondary/80 backdrop-blur-[1px]",
        "border-x border-dashed border-ink/30",
        className
      )}
      style={{
        boxShadow: "inset 0 0 12px rgba(0,0,0,0.06)",
      }}
    />
  )
}

/* Push-pin tack */
export function Tack({ className }: { className?: string }) {
  return (
    <svg
      className={cn("pointer-events-none drop-shadow", className)}
      viewBox="0 0 32 36"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="16" cy="12" r="10" fill="var(--primary)" stroke="var(--ink)" strokeWidth="2.5" />
      <circle cx="12.5" cy="8.5" r="2.6" fill="#fff" opacity="0.85" />
      <path d="M16 22 L16 34" stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}

export function Squiggle({ className }: { className?: string }) {
  return (
    <svg
      className={cn("pointer-events-none", className)}
      viewBox="0 0 160 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 10 Q 16 0, 28 10 T 52 10 T 76 10 T 100 10 T 124 10 T 148 10 T 156 10"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function Heart({ className }: { className?: string }) {
  return (
    <svg
      className={cn("pointer-events-none", className)}
      viewBox="0 0 40 38"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M20 34 C 6 24, 3 14, 9 8 C 14 3, 20 7, 20 13 C 20 7, 26 3, 31 8 C 37 14, 34 24, 20 34 Z"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinejoin="round"
        fill="currentColor"
        fillOpacity="0.12"
      />
    </svg>
  )
}
