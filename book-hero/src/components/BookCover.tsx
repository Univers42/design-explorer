import { cn } from "@/lib/utils"

/**
 * The hero showpiece: a frosted-glass book cover rendered entirely in inline
 * SVG — translucent layers, a specular highlight sweeping the front face, an
 * embossed glass title, and a 3D spine. No external images; the whole object
 * looks like it is cut from the same glass as the rest of the page.
 */
export function BookCover({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 480"
      className={cn("h-auto w-full max-w-[340px] drop-shadow-[0_40px_60px_rgba(76,29,149,0.4)]", className)}
      role="img"
      aria-label="Book Hero — frosted glass collector's edition cover"
    >
      <defs>
        <linearGradient id="bh-face" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.72" />
          <stop offset="48%" stopColor="#f3e8ff" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#e9d5ff" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient id="bh-spine" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c4b5fd" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#a78bfa" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id="bh-sheen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="40%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="bh-title" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7c3aed" />
          <stop offset="55%" stopColor="#c026d3" />
          <stop offset="100%" stopColor="#fb7185" />
        </linearGradient>
        <radialGradient id="bh-emboss" cx="50%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* spine (3D depth) */}
      <path d="M40 26 L40 452 L24 440 L24 40 Z" fill="url(#bh-spine)" />

      {/* front face — the frosted pane */}
      <rect
        x="40"
        y="20"
        width="288"
        height="440"
        rx="18"
        fill="url(#bh-face)"
        stroke="rgba(255,255,255,0.85)"
        strokeWidth="1.5"
      />
      {/* inner emboss glow */}
      <rect x="40" y="20" width="288" height="440" rx="18" fill="url(#bh-emboss)" opacity="0.5" />

      {/* hairline inset border */}
      <rect
        x="60"
        y="40"
        width="248"
        height="400"
        rx="10"
        fill="none"
        stroke="rgba(124,58,237,0.35)"
        strokeWidth="1"
        strokeDasharray="2 4"
      />

      {/* abstract glass-city emblem */}
      <g opacity="0.9">
        <rect x="150" y="120" width="22" height="120" rx="3" fill="rgba(124,58,237,0.35)" />
        <rect x="178" y="92" width="26" height="148" rx="3" fill="rgba(192,38,211,0.35)" />
        <rect x="210" y="140" width="20" height="100" rx="3" fill="rgba(45,212,191,0.4)" />
        <circle cx="191" cy="74" r="13" fill="none" stroke="url(#bh-title)" strokeWidth="3" />
      </g>

      {/* title */}
      <text
        x="184"
        y="300"
        textAnchor="middle"
        fontFamily="Fraunces, serif"
        fontWeight="900"
        fontSize="44"
        fill="url(#bh-title)"
        letterSpacing="-1"
      >
        BOOK
      </text>
      <text
        x="184"
        y="348"
        textAnchor="middle"
        fontFamily="Fraunces, serif"
        fontWeight="900"
        fontSize="44"
        fill="url(#bh-title)"
        letterSpacing="-1"
      >
        HERO
      </text>

      <text
        x="184"
        y="396"
        textAnchor="middle"
        fontFamily="Inter, sans-serif"
        fontWeight="600"
        fontSize="13"
        letterSpacing="4"
        fill="#6b5b8a"
      >
        A NOVEL
      </text>
      <text
        x="184"
        y="420"
        textAnchor="middle"
        fontFamily="Fraunces, serif"
        fontStyle="italic"
        fontSize="16"
        fill="#2a1648"
      >
        Mara Voss
      </text>

      {/* specular sweep */}
      <path d="M40 20 L150 20 L60 460 L40 460 Z" fill="url(#bh-sheen)" opacity="0.6" />
    </svg>
  )
}
