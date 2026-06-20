import { useState, useRef, useEffect, type ReactNode } from "react"
import { gsap } from "gsap"
import "./BubbleMenu.css"

interface MenuItem {
  label: string
  href: string
  ariaLabel?: string
  rotation?: number
  hoverStyles?: { bgColor: string; textColor: string }
}

interface BubbleMenuProps {
  logo?: string | ReactNode
  onMenuClick?: (isOpen: boolean) => void
  className?: string
  style?: React.CSSProperties
  menuAriaLabel?: string
  menuBg?: string
  menuContentColor?: string
  useFixedPosition?: boolean
  items?: MenuItem[]
  animationEase?: string
  animationDuration?: number
  staggerDelay?: number
}

const DEFAULT_ITEMS: MenuItem[] = [
  { label: "Tech", href: "#tech", rotation: -6, hoverStyles: { bgColor: "#d7ff2e", textColor: "#08080a" } },
  { label: "Showcase", href: "#showcase", rotation: 4, hoverStyles: { bgColor: "#d7ff2e", textColor: "#08080a" } },
  { label: "Specs", href: "#specs", rotation: -3, hoverStyles: { bgColor: "#d7ff2e", textColor: "#08080a" } },
  { label: "Buy", href: "#buy", rotation: 5, hoverStyles: { bgColor: "#d7ff2e", textColor: "#08080a" } },
  { label: "FAQ", href: "#faq", rotation: -4, hoverStyles: { bgColor: "#d7ff2e", textColor: "#08080a" } },
]

export default function BubbleMenu({
  logo,
  onMenuClick,
  className,
  style,
  menuAriaLabel = "Toggle menu",
  menuBg = "#fff",
  menuContentColor = "#111",
  useFixedPosition = false,
  items,
  animationEase = "back.out(1.5)",
  animationDuration = 0.5,
  staggerDelay = 0.12,
}: BubbleMenuProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showOverlay, setShowOverlay] = useState(false)
  const overlayRef = useRef<HTMLDivElement>(null)
  const bubblesRef = useRef<(HTMLAnchorElement | null)[]>([])
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([])

  const menuItems = items && items.length ? items : DEFAULT_ITEMS

  const containerClassName = ["bubble-menu", useFixedPosition ? "fixed" : "absolute", className]
    .filter(Boolean)
    .join(" ")

  const handleToggle = () => {
    const nextState = !isMenuOpen
    if (nextState) setShowOverlay(true)
    setIsMenuOpen(nextState)
    onMenuClick?.(nextState)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
    onMenuClick?.(false)
  }

  // Animate the pills in / out whenever the menu opens.
  useEffect(() => {
    const overlay = overlayRef.current
    const bubbles = bubblesRef.current.filter(Boolean) as HTMLAnchorElement[]
    const labels = labelRefs.current.filter(Boolean) as HTMLSpanElement[]

    if (isMenuOpen) {
      if (overlay) overlay.style.display = "flex"
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches

      gsap.set(bubbles, { scale: 0, transformOrigin: "center" })
      gsap.set(labels, { y: 16, autoAlpha: 0 })

      gsap.to(bubbles, {
        scale: 1,
        duration: reduce ? 0.001 : animationDuration,
        ease: animationEase,
        stagger: reduce ? 0 : staggerDelay,
      })
      gsap.to(labels, {
        y: 0,
        autoAlpha: 1,
        duration: reduce ? 0.001 : animationDuration,
        ease: "power3.out",
        stagger: reduce ? 0 : staggerDelay,
        delay: reduce ? 0 : 0.08,
      })
    } else if (showOverlay) {
      const bubblesNow = bubblesRef.current.filter(Boolean) as HTMLAnchorElement[]
      gsap.to(bubblesNow, {
        scale: 0,
        duration: 0.2,
        ease: "power2.in",
        onComplete: () => {
          if (overlay) overlay.style.display = "none"
          setShowOverlay(false)
        },
      })
    }
  }, [isMenuOpen, showOverlay, animationDuration, animationEase, staggerDelay])

  // Escape closes the menu.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMenuOpen) closeMenu()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [isMenuOpen])

  return (
    <>
      <nav className={containerClassName} style={style} aria-label="Primary">
        {typeof logo === "string" ? (
          <span className="bubble" style={{ background: menuBg, color: menuContentColor }}>
            {logo}
          </span>
        ) : (
          logo
        )}

        <button
          type="button"
          className={`bubble menu-btn${isMenuOpen ? " open" : ""}`}
          style={{ background: menuBg }}
          onClick={handleToggle}
          aria-label={menuAriaLabel}
          aria-expanded={isMenuOpen}
        >
          <span className="menu-line" style={{ background: menuContentColor }} />
          <span className="menu-line short" style={{ background: menuContentColor }} />
        </button>
      </nav>

      {showOverlay && (
        <div ref={overlayRef} className="bubble-menu-items" role="dialog" aria-modal="true">
          <ul className="pill-list">
            {menuItems.map((item, i) => (
              <li key={item.label} className="pill-col">
                <a
                  href={item.href}
                  ref={(el) => {
                    bubblesRef.current[i] = el
                  }}
                  className="pill-link"
                  aria-label={item.ariaLabel || item.label}
                  onClick={closeMenu}
                  style={
                    {
                      "--item-rot": `${item.rotation ?? 0}deg`,
                      "--pill-bg": "#111114",
                      "--pill-color": "#f5f5f4",
                      "--hover-bg": item.hoverStyles?.bgColor ?? "#d7ff2e",
                      "--hover-color": item.hoverStyles?.textColor ?? "#08080a",
                    } as React.CSSProperties
                  }
                >
                  <span
                    className="pill-label"
                    ref={(el) => {
                      labelRefs.current[i] = el
                    }}
                  >
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  )
}
