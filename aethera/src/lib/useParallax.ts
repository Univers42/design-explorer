import { useEffect, useRef, useState } from "react"

const prefersReduced =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches

/**
 * Tracks a 0..1 scroll progress across the whole document — used to drive the
 * top reading-progress bar (a Parallax-Storytelling chapter indicator).
 */
export function useScrollProgress() {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const h =
          document.documentElement.scrollHeight - window.innerHeight
        setProgress(h > 0 ? Math.min(1, window.scrollY / h) : 0)
      })
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])
  return progress
}

/**
 * JS-driven parallax offset for elements that aren't inside the CSS-perspective
 * scrollport (cards, images). Returns a translateY in px proportional to how
 * far the element is from viewport centre, scaled by `speed`.
 * Respects prefers-reduced-motion (returns 0).
 */
export function useParallaxOffset(speed = 0.15) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [offset, setOffset] = useState(0)
  useEffect(() => {
    if (prefersReduced) return
    const el = ref.current
    if (!el) return
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect()
        const center = rect.top + rect.height / 2
        const delta = center - window.innerHeight / 2
        setOffset(-delta * speed)
      })
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [speed])
  return { ref, offset }
}

/** Active chapter index via IntersectionObserver — drives the nav indicator. */
export function useActiveChapter(ids: string[]) {
  const [active, setActive] = useState(ids[0] ?? "")
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [ids.join(",")])
  return active
}
