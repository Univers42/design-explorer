import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { NAV } from "@/data"
import { cn } from "@/lib/utils"
import { PixelSprite } from "./PixelSprite"

export function Nav() {
  const [open, setOpen] = useState(false)
  const [coins, setCoins] = useState(0)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b-4 border-ink bg-void/95 backdrop-blur-[2px]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a
          href="#top"
          className="flex items-center gap-3 outline-none"
          aria-label="SHAMONI home"
        >
          <span className="animate-[bob_0.9s_steps(4,end)_infinite]">
            <PixelSprite name="mushroom" size={4} title="Shamoni mascot" />
          </span>
          <span className="font-pixel text-base tracking-tight text-paper sm:text-lg">
            SHAM<span className="text-magenta">O</span>NI
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="cursor-pointer border-4 border-transparent px-3 py-2 font-pixel text-[10px] uppercase text-[#c9bdf0] outline-none hover:border-ink hover:bg-dusk hover:text-cyan"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setCoins((c) => c + 1)}
            aria-label="Insert coin"
            className="hidden cursor-pointer items-center gap-2 border-4 border-ink bg-night px-3 py-1.5 pix-shadow sm:flex"
          >
            <span className="animate-[coin_0.6s_steps(8,end)_infinite]">
              <PixelSprite name="coin" size={3} title="Coin" />
            </span>
            <span className="font-pixel text-[10px] text-gold">x{coins}</span>
          </button>

          <a
            href="#contact"
            className="pix-btn hidden cursor-pointer border-4 border-ink bg-magenta px-5 py-2 font-pixel text-[10px] uppercase text-ink pix-shadow hover:bg-[#ff5aa3] md:inline-flex"
          >
            Start
          </a>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="cursor-pointer border-4 border-ink bg-night p-2 text-paper pix-shadow md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "border-t-4 border-ink bg-void md:hidden",
          open ? "block" : "hidden"
        )}
      >
        <nav className="flex flex-col gap-2 px-4 py-4">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="cursor-pointer border-4 border-ink bg-night px-4 py-3 font-pixel text-[11px] uppercase text-paper pix-shadow hover:bg-dusk hover:text-cyan"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="cursor-pointer border-4 border-ink bg-magenta px-4 py-3 text-center font-pixel text-[11px] uppercase text-ink pix-shadow"
          >
            Press Start
          </a>
        </nav>
      </div>
    </header>
  )
}
