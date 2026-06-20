import { useEffect, useState } from "react"
import { motion, useScroll, useSpring } from "motion/react"
import { Menu, X, Sparkles } from "lucide-react"
import { navLinks } from "@/data"
import { cn } from "@/lib/utils"

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
  })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled ? "glass border-b border-border" : "border-b border-transparent"
      )}
    >
      {/* Scroll-progress narrative ribbon */}
      <motion.div
        className="absolute inset-x-0 top-0 h-[2px] origin-left"
        style={{
          scaleX: progress,
          background:
            "linear-gradient(90deg,#FF3D77,#FFB1CE,#7DD3FC,#06B6D4,#E0AEFF,#F72585)",
        }}
      />
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <a
          href="#prologue"
          className="flex cursor-pointer items-center gap-2 text-foreground"
        >
          <Sparkles size={18} className="text-primary" />
          <span className="font-story text-lg font-semibold tracking-tight">
            Glow Features
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-chapter cursor-pointer text-[11px] text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#epilogue"
            className="cursor-pointer rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Write yours
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex cursor-pointer items-center justify-center rounded-md p-2 text-foreground md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="glass border-t border-border md:hidden">
          <div className="flex flex-col gap-1 px-5 py-4">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-chapter cursor-pointer rounded-md px-2 py-3 text-[12px] text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#epilogue"
              onClick={() => setOpen(false)}
              className="mt-2 cursor-pointer rounded-full bg-primary px-5 py-3 text-center text-sm font-medium text-primary-foreground"
            >
              Write yours
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
