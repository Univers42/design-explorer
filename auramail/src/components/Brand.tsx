/* AuraMail logomark — the spec's four-sparkle / concave-square mark, recolored
 * for brutalism (black mark on a hard-bordered tile). */
export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 256 256" className={className} fill="none" aria-hidden="true">
      <path
        d="M 0 128 C 70.692 128 128 185.308 128 256 L 64 256 C 64 220.654 35.346 192 0 192 Z M 256 192 C 220.654 192 192 220.654 192 256 L 128 256 C 128 185.308 185.308 128 256 128 Z M 128 0 C 128 70.692 70.692 128 0 128 L 0 64 C 35.346 64 64 35.346 64 0 Z M 192 0 C 192 35.346 220.654 64 256 64 L 256 128 C 185.308 128 128 70.692 128 0 Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <a
      href="#top"
      className={`group flex cursor-pointer select-none items-center gap-2.5 ${className}`}
      aria-label="AuraMail home"
    >
      <span className="flex h-9 w-9 items-center justify-center border-[3px] border-black bg-[var(--accent-yellow)] text-black shadow-[3px_3px_0_0_#000] transition-transform duration-75 group-hover:translate-x-[1px] group-hover:translate-y-[1px] group-hover:shadow-[1px_1px_0_0_#000]">
        <LogoMark className="h-5 w-5" />
      </span>
      <span className="font-display text-xl font-bold uppercase tracking-brutal">
        Aura<span className="bg-black px-1 text-[var(--accent-yellow)]">Mail</span>
      </span>
    </a>
  )
}
