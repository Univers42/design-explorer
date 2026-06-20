/** Self-contained neumorphic wordmark for nexto. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <a
      href="#top"
      className={`flex items-center gap-[9px] cursor-pointer select-none ${className}`}
      aria-label="nexto. — back to top"
    >
      <span className="neu-raised-sm grid h-8 w-8 place-items-center rounded-[10px]">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M5 19V5l14 14V5"
            stroke="url(#lg)"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <defs>
            <linearGradient id="lg" x1="5" y1="5" x2="19" y2="19" gradientUnits="userSpaceOnUse">
              <stop stopColor="#8e87ff" />
              <stop offset="1" stopColor="#5249e6" />
            </linearGradient>
          </defs>
        </svg>
      </span>
      <span className="text-[20px] font-bold tracking-[-0.3px] text-ink">nexto.</span>
    </a>
  )
}
