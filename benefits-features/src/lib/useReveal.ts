import { useEffect } from "react"

/**
 * Adds `.is-in` to every `.reveal` element as it scrolls into view.
 * Lightweight alternative to per-element motion wrappers for the long-form
 * editorial sections. Respects prefers-reduced-motion via CSS.
 */
export function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"))
    if (els.length === 0) return

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in")
            io.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
    )

    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}
