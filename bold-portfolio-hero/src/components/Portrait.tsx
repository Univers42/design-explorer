import { cn } from "@/lib/utils"

/**
 * Self-contained inline-SVG portrait (no external images).
 * Rendered behind the paint-stroke mask via the .stroke-mask utility for the
 * "rough cutout" look the spec calls for. Liquid-glass styling: soft glassy
 * highlights, iridescent rim light on the figure.
 */
export function Portrait({ className }: { className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <div className="stroke-mask h-full w-full">
        <svg
          viewBox="0 0 400 480"
          className="h-full w-full"
          role="img"
          aria-label="Portrait illustration of Olivia, a UI/UX designer"
        >
          <defs>
            <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffb07a" />
              <stop offset="100%" stopColor="#ff6a2b" />
            </linearGradient>
            <linearGradient id="skin" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffd9b8" />
              <stop offset="100%" stopColor="#f0a878" />
            </linearGradient>
            <linearGradient id="hair" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3a2218" />
              <stop offset="100%" stopColor="#1c100a" />
            </linearGradient>
            <linearGradient id="cloth" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#ffe3cf" />
            </linearGradient>
            <radialGradient id="glow" cx="50%" cy="35%" r="60%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="400" height="480" fill="url(#bg)" />
          <circle cx="200" cy="170" r="200" fill="url(#glow)" />

          {/* shoulders / clothing */}
          <path
            d="M70 480 C80 360 130 320 200 320 C270 320 320 360 330 480 Z"
            fill="url(#cloth)"
          />
          {/* neck */}
          <rect x="178" y="250" width="44" height="80" rx="20" fill="url(#skin)" />
          {/* hair back */}
          <path
            d="M120 170 C120 90 160 50 200 50 C240 50 280 90 280 170 C280 250 250 300 200 300 C150 300 120 250 120 170 Z"
            fill="url(#hair)"
          />
          {/* face */}
          <ellipse cx="200" cy="180" rx="72" ry="86" fill="url(#skin)" />
          {/* hair front sweep */}
          <path
            d="M128 165 C128 100 165 62 200 62 C235 62 272 100 272 165 C250 135 230 120 200 120 C172 120 150 138 138 168 C134 178 128 178 128 165 Z"
            fill="url(#hair)"
          />
          {/* eyes */}
          <ellipse cx="172" cy="178" rx="8" ry="10" fill="#241712" />
          <ellipse cx="228" cy="178" rx="8" ry="10" fill="#241712" />
          <circle cx="174" cy="175" r="2.5" fill="#fff" />
          <circle cx="230" cy="175" r="2.5" fill="#fff" />
          {/* brows */}
          <path d="M160 162 q12 -8 24 -2" stroke="#2a1a12" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M216 160 q12 -6 24 2" stroke="#2a1a12" strokeWidth="4" fill="none" strokeLinecap="round" />
          {/* nose + lips */}
          <path d="M200 186 l-6 22 q6 6 12 0" stroke="#d98b5e" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M186 224 q14 14 28 0 q-14 6 -28 0 Z" fill="#e85d4a" />
          {/* iridescent rim light on the cheek/jaw */}
          <path
            d="M132 200 C150 250 175 268 200 268"
            stroke="#fff"
            strokeWidth="3"
            fill="none"
            opacity="0.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  )
}
