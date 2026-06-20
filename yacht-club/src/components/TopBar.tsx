import { cn } from "@/lib/utils"

type Props = {
  onLogo: () => void
  onToggleMenu: () => void
  isMenuOpen: boolean
}

export function TopBar({ onLogo, onToggleMenu, isMenuOpen }: Props) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-5 py-6 md:px-10 md:py-7">
      <button
        type="button"
        onClick={onLogo}
        className="cursor-pointer text-xl tracking-[0.35em] text-foreground transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 md:text-2xl"
        aria-label="MARIS — home"
      >
        MARIS
      </button>

      <button
        type="button"
        onClick={onToggleMenu}
        aria-expanded={isMenuOpen}
        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        className="group flex cursor-pointer items-center gap-3 text-sm tracking-[0.25em] text-foreground transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 md:text-base"
      >
        <span>{isMenuOpen ? "Close" : "Menu"}</span>
        <span className="relative flex h-3 w-6 flex-col justify-between">
          <span
            className={cn(
              "h-px w-full bg-current transition-transform duration-300",
              isMenuOpen && "translate-y-[5px] rotate-45"
            )}
          />
          <span
            className={cn(
              "h-px w-full bg-current transition-transform duration-300",
              isMenuOpen && "-translate-y-[5px] -rotate-45"
            )}
          />
        </span>
      </button>
    </header>
  )
}
