import * as React from "react"
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"

import { Logo } from "@/components/Logo"
import { Button } from "@/components/ui/button"
import { BookDemoDialog } from "@/components/BookDemoDialog"
import { modules, navLinks } from "@/lib/data"
import { cn } from "@/lib/utils"

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false)
  const [appsOpen, setAppsOpen] = React.useState(false)
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const closeTimer = React.useRef<number | undefined>(undefined)

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  React.useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [mobileOpen])

  function openApps() {
    window.clearTimeout(closeTimer.current)
    setAppsOpen(true)
  }
  function scheduleCloseApps() {
    closeTimer.current = window.setTimeout(() => setAppsOpen(false), 120)
  }

  function go(href: string) {
    setMobileOpen(false)
    setAppsOpen(false)
    const el = document.querySelector(href)
    el?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border bg-background/85 backdrop-blur-md shadow-sm"
          : "border-b border-transparent bg-background/40 backdrop-blur-sm"
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
          className="rounded-md"
          aria-label="Orbio home"
        >
          <Logo />
        </a>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 lg:flex">
          <div className="relative" onMouseEnter={openApps} onMouseLeave={scheduleCloseApps}>
            <button
              type="button"
              aria-expanded={appsOpen}
              aria-haspopup="true"
              onClick={() => setAppsOpen((o) => !o)}
              className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-semibold text-foreground/80 transition-colors hover:bg-muted hover:text-foreground cursor-pointer"
            >
              Apps
              <ChevronDown
                className={cn("size-4 transition-transform", appsOpen && "rotate-180")}
              />
            </button>
            <AnimatePresence>
              {appsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-1/2 top-full mt-2 w-[640px] -translate-x-1/2 rounded-xl border border-border bg-popover p-3 shadow-[var(--shadow-lift)]"
                  onMouseEnter={openApps}
                  onMouseLeave={scheduleCloseApps}
                >
                  <div className="grid grid-cols-2 gap-1">
                    {modules.map((m) => {
                      const Icon = m.icon
                      return (
                        <button
                          key={m.name}
                          type="button"
                          onClick={() => go("#apps")}
                          className="group flex items-start gap-3 rounded-lg p-3 text-left transition-colors hover:bg-muted cursor-pointer"
                        >
                          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand-strong transition-colors group-hover:bg-accent group-hover:text-white">
                            <Icon className="size-4.5" />
                          </span>
                          <span>
                            <span className="block text-sm font-semibold text-foreground">
                              {m.name}
                            </span>
                            <span className="block text-xs leading-snug text-muted-foreground line-clamp-1">
                              {m.blurb}
                            </span>
                          </span>
                        </button>
                      )
                    })}
                  </div>
                  <button
                    type="button"
                    onClick={() => go("#apps")}
                    className="mt-2 flex w-full items-center justify-between rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 cursor-pointer"
                  >
                    Explore all 12 apps
                    <ArrowRight className="size-4" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {navLinks.slice(1).map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault()
                go(link.href)
              }}
              className="rounded-md px-3 py-2 text-sm font-semibold text-foreground/80 transition-colors hover:bg-muted hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <BookDemoDialog>
            <Button variant="ghost" size="default">
              Book a demo
            </Button>
          </BookDemoDialog>
          <Button variant="brand" onClick={() => go("#pricing")}>
            Start free
          </Button>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="inline-flex size-10 items-center justify-center rounded-md text-foreground transition-colors hover:bg-muted lg:hidden cursor-pointer"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((o) => !o)}
        >
          {mobileOpen ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-border bg-background lg:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault()
                    go(link.href)
                  }}
                  className="block rounded-lg px-3 py-3 text-base font-semibold text-foreground transition-colors hover:bg-muted"
                >
                  {link.label}
                </a>
              ))}
              <div className="grid gap-2 pt-3">
                <BookDemoDialog>
                  <Button variant="outline" size="lg" className="w-full">
                    Book a demo
                  </Button>
                </BookDemoDialog>
                <Button variant="brand" size="lg" className="w-full" onClick={() => go("#pricing")}>
                  Start free
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
