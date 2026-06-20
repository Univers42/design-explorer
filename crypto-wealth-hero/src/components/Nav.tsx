import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { nav } from "@/data"
import { cn } from "@/lib/utils"

function Logo() {
  // Flat geometric mark: three solid blocks forming a rising "stack".
  return (
    <span className="flex items-center gap-2.5">
      <span className="flex h-9 w-9 items-end gap-[3px] rounded-[4px] border-2 border-ink bg-paper p-[5px]">
        <span className="h-[40%] w-1/3 bg-blue" />
        <span className="h-[65%] w-1/3 bg-amber" />
        <span className="h-full w-1/3 bg-emerald" />
      </span>
      <span className="font-display text-xl font-bold tracking-tight">Coinflat</span>
    </span>
  )
}

export function Nav() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 20)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav
        className={cn(
          "flat-transition mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6",
          solid ? "border-b-2 border-ink bg-paper" : "border-b-2 border-transparent"
        )}
      >
        <a href="#top" className="flat-transition hover:opacity-80">
          <Logo />
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="flat-transition text-sm font-bold text-ink/75 hover:text-blue"
            >
              {n.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Button asChild variant="ghost" size="sm">
            <a href="#top">Log in</a>
          </Button>
          <Button asChild variant="amber" size="sm">
            <a href="#start">Open account</a>
          </Button>
        </div>

        <button
          className="flat-transition flex size-11 items-center justify-center rounded-[4px] border-2 border-ink bg-paper hover:bg-amber md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-b-2 border-ink bg-paper px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="flat-transition rounded-[4px] px-3 py-3 text-base font-bold hover:bg-sand"
              >
                {n.label}
              </a>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2">
              <Button asChild variant="outline" onClick={() => setOpen(false)}>
                <a href="#top">Log in</a>
              </Button>
              <Button asChild variant="amber" onClick={() => setOpen(false)}>
                <a href="#start">Open account</a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
