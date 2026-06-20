import { cn } from "@/lib/utils"

/** Angular geometric VaultShield mark, recolored neon-green for OLED. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="28"
      height="28"
      fill="none"
      overflow="visible"
      viewBox="0 0 256 256"
      className={cn(className)}
      role="img"
      aria-label="VaultShield logo"
    >
      <path
        d="M 64 128 L 64.5 128 L 32 95 L 0 64 L 0 0 L 64 0 L 128 64 L 128 64.5 L 161 32 L 192 0 L 256 0 L 256 64 L 192 128 L 128 128 L 128 192 L 96 223 L 63.5 256 L 0 256 L 0 192 Z M 256 192 L 224 223 L 191.5 256 L 128 256 L 128 192 L 192 128 L 256 128 Z"
        fill="url(#vs-grad)"
      />
      <defs>
        <linearGradient id="vs-grad" x1="0" y1="0" x2="256" y2="256">
          <stop offset="0" stopColor="#2bff88" />
          <stop offset="1" stopColor="#3df0ff" />
        </linearGradient>
      </defs>
    </svg>
  )
}
