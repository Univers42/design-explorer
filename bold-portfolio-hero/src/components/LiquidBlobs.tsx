/**
 * Liquid Glass ambient background:
 *  - morphing CSS blobs (border-radius animation) blended with mix-blend-screen
 *  - an SVG goo/morph filter "liquid" pair for the signature flowing-glass feel
 */
export function LiquidBlobs() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* morphing glow blobs (CSS) */}
      <div className="lq-blob lq-blob-1" />
      <div className="lq-blob lq-blob-2" />
      <div className="lq-blob lq-blob-3" />

      {/* SVG liquid metaballs with a goo filter for true morphing glass */}
      <svg
        className="absolute inset-0 h-full w-full opacity-40"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1000 1000"
      >
        <defs>
          <filter id="goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="28" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -10"
              result="goo"
            />
            <feBlend in="SourceGraphic" in2="goo" />
          </filter>
          <radialGradient id="lqgrad" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="60%" stopColor="#ffd2a0" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <g filter="url(#goo)" style={{ mixBlendMode: "screen" }} fill="url(#lqgrad)">
          <circle cx="300" cy="260" r="120">
            <animate
              attributeName="cy"
              values="260;360;260"
              dur="9s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="cx"
              values="300;380;300"
              dur="11s"
              repeatCount="indefinite"
            />
          </circle>
          <circle cx="430" cy="320" r="90">
            <animate
              attributeName="cx"
              values="430;320;430"
              dur="8s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="cy"
              values="320;240;320"
              dur="10s"
              repeatCount="indefinite"
            />
          </circle>
          <circle cx="720" cy="720" r="140">
            <animate
              attributeName="cy"
              values="720;640;720"
              dur="12s"
              repeatCount="indefinite"
            />
            <animate
              attributeName="cx"
              values="720;640;720"
              dur="9.5s"
              repeatCount="indefinite"
            />
          </circle>
        </g>
      </svg>
    </div>
  )
}
