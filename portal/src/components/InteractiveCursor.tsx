import { useEffect, useRef } from "react"

/**
 * InteractiveCursor — the signature of "Interactive Cursor Design".
 *
 * - Custom cursor dot + lagging ring (lerp-based smoothing).
 * - Magnetic pull: cursor + the target both ease toward each other when the
 *   pointer is near an element marked [data-magnetic].
 * - Cursor morph on hover ([data-cursor="hover" | "text" | "view"]).
 * - Trail of fading dots that follow the pointer.
 * - Click feedback ring pulse.
 *
 * Falls back gracefully: on touch / coarse-pointer devices the whole thing
 * is disabled and the native cursor is used (accessibility).
 */
const TRAIL_COUNT = 9

export default function InteractiveCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)
  const trailRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const fine =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches
    if (!fine) return

    document.body.classList.add("cursor-ready")

    const dot = dotRef.current!
    const ring = ringRef.current!
    const trails = trailRefs.current

    // pointer target + smoothed positions
    const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const dotPos = { ...pointer }
    const ringPos = { ...pointer }
    const trailPos = Array.from({ length: TRAIL_COUNT }, () => ({
      ...pointer,
    }))

    let magnetEl: HTMLElement | null = null
    let raf = 0
    let visible = false

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX
      pointer.y = e.clientY
      if (!visible) {
        visible = true
        dot.style.opacity = "1"
        ring.style.opacity = "1"
      }

      // Magnetic detection: find nearest [data-magnetic] within distance.
      const els = document.querySelectorAll<HTMLElement>("[data-magnetic]")
      const maxDist = 120
      let found: HTMLElement | null = null
      let foundDist = Infinity
      els.forEach((el) => {
        const r = el.getBoundingClientRect()
        const cx = r.left + r.width / 2
        const cy = r.top + r.height / 2
        const d = Math.hypot(e.clientX - cx, e.clientY - cy)
        if (d < maxDist && d < foundDist) {
          foundDist = d
          found = el
        }
      })
      // reset previous magnet element transform if it changed
      if (magnetEl && magnetEl !== found) {
        magnetEl.style.transform = ""
      }
      magnetEl = found
    }

    const setCursorClass = (el: Element | null) => {
      document.body.classList.remove(
        "cursor-hover",
        "cursor-text",
        "cursor-view"
      )
      if (!el) return
      const target = (el as HTMLElement).closest?.(
        "[data-cursor], a, button, input, textarea, select, [role='button']"
      ) as HTMLElement | null
      if (!target) return
      const kind = target.getAttribute("data-cursor")
      if (kind === "view") document.body.classList.add("cursor-view")
      else if (
        kind === "text" ||
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA"
      )
        document.body.classList.add("cursor-text")
      else document.body.classList.add("cursor-hover")
    }

    const onOver = (e: Event) => setCursorClass(e.target as Element)
    const onDown = () => document.body.classList.add("cursor-down")
    const onUp = () => document.body.classList.remove("cursor-down")
    const onLeave = () => {
      visible = false
      dot.style.opacity = "0"
      ring.style.opacity = "0"
    }

    const lerp = (a: number, b: number, n: number) => a + (b - a) * n

    const tick = () => {
      // ease dot fast, ring slower for that signature lag
      dotPos.x = lerp(dotPos.x, pointer.x, 0.32)
      dotPos.y = lerp(dotPos.y, pointer.y, 0.32)
      ringPos.x = lerp(ringPos.x, pointer.x, 0.16)
      ringPos.y = lerp(ringPos.y, pointer.y, 0.16)

      dot.style.transform = `translate3d(${dotPos.x}px, ${dotPos.y}px, 0) translate(-50%, -50%)`
      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%)`

      // trail chain
      let px = dotPos.x
      let py = dotPos.y
      for (let i = 0; i < trailPos.length; i++) {
        const t = trailPos[i]
        t.x = lerp(t.x, px, 0.5)
        t.y = lerp(t.y, py, 0.5)
        px = t.x
        py = t.y
        const node = trails[i]
        if (node) {
          const scale = 1 - i / (trailPos.length + 2)
          node.style.transform = `translate3d(${t.x}px, ${t.y}px, 0) translate(-50%, -50%) scale(${scale})`
          node.style.opacity = String(0.4 - i * 0.04)
        }
      }

      // magnetic pull on the element itself
      if (magnetEl) {
        const r = magnetEl.getBoundingClientRect()
        const cx = r.left + r.width / 2
        const cy = r.top + r.height / 2
        const pullX = (pointer.x - cx) * 0.32
        const pullY = (pointer.y - cy) * 0.32
        magnetEl.style.transform = `translate(${pullX}px, ${pullY}px)`
      }

      raf = requestAnimationFrame(tick)
    }

    window.addEventListener("pointermove", onMove, { passive: true })
    window.addEventListener("pointerover", onOver, { passive: true })
    window.addEventListener("pointerdown", onDown)
    window.addEventListener("pointerup", onUp)
    document.addEventListener("pointerleave", onLeave)
    if (!reduced) raf = requestAnimationFrame(tick)
    else {
      // static cursor if reduced motion
      const place = () => {
        dot.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0) translate(-50%, -50%)`
        ring.style.transform = `translate3d(${pointer.x}px, ${pointer.y}px, 0) translate(-50%, -50%)`
      }
      window.addEventListener("pointermove", place, { passive: true })
    }

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerover", onOver)
      window.removeEventListener("pointerdown", onDown)
      window.removeEventListener("pointerup", onUp)
      document.removeEventListener("pointerleave", onLeave)
      document.body.classList.remove(
        "cursor-ready",
        "cursor-hover",
        "cursor-text",
        "cursor-view",
        "cursor-down"
      )
      if (magnetEl) magnetEl.style.transform = ""
    }
  }, [])

  return (
    <>
      <div ref={dotRef} className="cursor-dot" style={{ opacity: 0 }} />
      <div ref={ringRef} className="cursor-ring" style={{ opacity: 0 }} />
      {Array.from({ length: TRAIL_COUNT }).map((_, i) => (
        <div
          key={i}
          ref={(el) => {
            trailRefs.current[i] = el
          }}
          className="cursor-trail"
          style={{ opacity: 0 }}
          aria-hidden
        />
      ))}
    </>
  )
}
