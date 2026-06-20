type Props = {
  g: [string, string]
  className?: string
}

/** Elegant gradient "hull" visual with a minimal sailboat silhouette. */
export function YachtVisual({ g, className }: Props) {
  return (
    <div
      className={className}
      style={{ background: `linear-gradient(155deg, ${g[0]}, ${g[1]})` }}
    >
      <div className="absolute inset-0 opacity-[0.14] [background:radial-gradient(circle_at_72%_18%,#fff,transparent_55%)]" />
      <svg
        viewBox="0 0 200 150"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g>
          <path d="M100 26 L100 96" stroke="rgba(255,255,255,0.35)" strokeWidth="1.1" />
          <path
            d="M100 32 L150 92 L100 92 Z"
            fill="rgba(255,255,255,0.10)"
            stroke="rgba(255,255,255,0.30)"
            strokeWidth="1"
          />
          <path
            d="M100 40 L64 92 L100 92 Z"
            fill="rgba(255,255,255,0.05)"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1"
          />
          <path
            d="M56 100 Q100 118 144 100 L150 100 Q100 126 50 100 Z"
            fill="rgba(0,0,0,0.28)"
            stroke="rgba(255,255,255,0.30)"
            strokeWidth="1"
          />
        </g>
      </svg>
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent" />
    </div>
  )
}
