/** METRX brand mark — two stacked "signal" waves (Bitcoin-orange gradient). */
export function Logo({
  className,
  width = 34,
  height = 25,
}: {
  className?: string
  width?: number
  height?: number
}) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 30 22"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="metrx-grad" x1="0" y1="0" x2="30" y2="22" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFD600" />
          <stop offset="0.5" stopColor="#F7931A" />
          <stop offset="1" stopColor="#EA580C" />
        </linearGradient>
      </defs>
      <path
        d="M2 4C2 4 8 1 15 6C22 11 28 8 28 8"
        stroke="url(#metrx-grad)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M2 16C2 16 8 13 15 18C22 23 28 20 28 20"
        stroke="url(#metrx-grad)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

/** Compact wordmark used in nav + footer. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={className}>
      <Logo width={30} height={22} />
      <span className="font-heading text-[19px] font-bold tracking-tight text-white">
        METR<span className="text-gradient-btc">X</span>
      </span>
    </span>
  )
}
