import type { SVGProps } from "react"

type P = SVGProps<SVGSVGElement>

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
  width: 20,
  height: 20,
}

export const Shield = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
)

export const Lock = (p: P) => (
  <svg {...base} {...p}>
    <rect x="5" y="11" width="14" height="9" rx="2" />
    <path d="M8 11V8a4 4 0 1 1 8 0v3" />
    <circle cx="12" cy="15.5" r="1" />
  </svg>
)

export const Check = (p: P) => (
  <svg {...base} strokeWidth={2.4} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" width={20} height={20} {...p}>
    <path d="M20 6L9 17l-5-5" />
  </svg>
)

export const Globe = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.5 2.5 15 0 18M12 3c-2.5 2.5-2.5 15 0 18" />
  </svg>
)

export const Award = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="9" r="5" />
    <path d="M9 13.5L7.5 21l4.5-2.5L16.5 21 15 13.5" />
  </svg>
)

export const Scale = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 4v16M7 20h10M5 8h14M5 8l-2.5 5a3 3 0 0 0 5 0L5 8zM19 8l-2.5 5a3 3 0 0 0 5 0L19 8z" />
  </svg>
)

export const ArrowRight = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)

export const Star = (p: P) => (
  <svg viewBox="0 0 24 24" width={16} height={16} fill="currentColor" {...p}>
    <path d="M12 2l2.9 6.1 6.7.9-4.9 4.6 1.2 6.6L12 17.8 6.1 20.2l1.2-6.6L2.4 9l6.7-.9L12 2z" />
  </svg>
)

export const Menu = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
)

export const Close = (p: P) => (
  <svg {...base} {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
)

export const Quote = (p: P) => (
  <svg viewBox="0 0 24 24" width={28} height={28} fill="currentColor" {...p}>
    <path d="M7 7H4a4 4 0 0 0-4 4v6h7v-7H4a3 3 0 0 1 3-3V7zm10 0h-3a4 4 0 0 0-4 4v6h7v-7h-3a3 3 0 0 1 3-3V7z" transform="translate(2 0)" />
  </svg>
)

const map = { shield: Shield, lock: Lock, check: Check, globe: Globe, award: Award, scale: Scale }
export function CredIcon({ name, ...p }: { name: keyof typeof map } & P) {
  const C = map[name]
  return <C {...p} />
}
