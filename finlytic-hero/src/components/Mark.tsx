// Finlytic brass crest — an inkwell-quill monogram inside an arch.
export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 44"
      className={className}
      role="img"
      aria-label="Finlytic crest"
    >
      <defs>
        <linearGradient id="brass-crest" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3e2b3" />
          <stop offset="0.5" stopColor="#c9a962" />
          <stop offset="1" stopColor="#9c7e3f" />
        </linearGradient>
      </defs>
      {/* arch-top shield */}
      <path
        d="M22 2c8 0 14 5 14 14v12c0 7-6 12-14 14-8-2-14-7-14-14V16C8 7 14 2 22 2Z"
        fill="none"
        stroke="url(#brass-crest)"
        strokeWidth="1.6"
      />
      {/* quill */}
      <path
        d="M15 30c4-9 10-15 16-18-1 7-6 14-13 17l-3 1Z"
        fill="url(#brass-crest)"
        opacity="0.95"
      />
      <path
        d="M16 29c3-6 7-10 11-12"
        fill="none"
        stroke="#1c1714"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      {/* inkwell line */}
      <path d="M14 31h9" stroke="url(#brass-crest)" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}
