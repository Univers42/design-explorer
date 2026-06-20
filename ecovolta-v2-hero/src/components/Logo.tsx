/** "closer" mark — a 23x23 rounded square with the signature blue→yellow
 *  radial gradient. The bolt nods to EcoVolta V2. */
export function Logo({ size = 23 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 23 23"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <radialGradient
          id="logoGrad"
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(3 3) rotate(45) scale(26)"
        >
          <stop stopColor="#368CFB" />
          <stop offset="0.45" stopColor="#5CAEFE" />
          <stop offset="1" stopColor="#FFEB85" />
        </radialGradient>
      </defs>
      <rect width="23" height="23" rx="7" fill="url(#logoGrad)" />
      <path
        d="M12.6 5.2 7.4 12.4h3.4l-1.2 5.4 5.4-7.6h-3.6l1.2-5z"
        fill="#fff"
        fillOpacity="0.96"
      />
    </svg>
  )
}
