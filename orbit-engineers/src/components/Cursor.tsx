import { useEffect, useRef, useState } from "react"

/**
 * Interactive Cursor Design — the signature of this site.
 *
 * - Native pointer is hidden; a blend-mode ring + dot follow the mouse with lerp.
 * - MAGNETIC PULL: when within --magnetic-distance of a [data-magnetic] target,
 *   the ring is dragged toward the element's centre and the element itself nudges.
 * - MORPH: over any [data-cursor] target the ring scales up and the label inside
 *   it changes (e.g. "GO", "DRAG", "VIEW"); over text inputs it becomes a caret.
 * - TRAIL: a short fading orbital trail of cyan dots.
 * - CLICK FEEDBACK: the ring punches in on pointerdown.
 * - Touch / coarse pointers: component renders nothing and never hides the cursor.
 */
export function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null)
  const dotRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)
  const trailRefs = useRef<(HTMLDivElement | null)[]>([])
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const fine =
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches
    if (!fine) return
    setEnabled(true)
    document.body.classList.add("cursor-on")
    return () => document.body.classList.remove("cursor-on")
  }, [])

  useEffect(() => {
    if (!enabled) return
    const TRAIL = 8

    // target (real mouse), ring (lerped) and per-trail positions
    let mx = window.innerWidth / 2
    let my = window.innerHeight / 2
    let rx = mx
    let ry = my
    const trail = Array.from({ length: TRAIL }, () => ({ x: mx, y: my }))

    let scale = 1
    let targetScale = 1
    let down = false
    let magnet: HTMLElement | null = null

    const onMove = (e: PointerEvent) => {
      mx = e.clientX
      my = e.clientY
    }
    const onDown = () => {
      down = true
    }
    const onUp = () => {
      down = false
    }

    // hover detection via event delegation
    const onOver = (e: Event) => {
      const t = (e.target as HTMLElement)?.closest?.(
        "[data-cursor],a,button,input,textarea,select,[role='button']"
      ) as HTMLElement | null
      if (!t) {
        targetScale = 1
        magnet = null
        if (labelRef.current) labelRef.current.textContent = ""
        ringRef.current?.style.setProperty("opacity", "1")
        return
      }
      const label =
        t.getAttribute("data-cursor") ??
        (t.tagName === "A" || t.getAttribute("role") === "button"
          ? "GO"
          : t.tagName === "BUTTON"
            ? "GO"
            : "")
      const isField = /INPUT|TEXTAREA|SELECT/.test(t.tagName)
      if (labelRef.current) labelRef.current.textContent = isField ? "" : label
      targetScale = isField ? 0.45 : 1.6
      magnet = t.hasAttribute("data-magnetic") ? t : null
    }

    window.addEventListener("pointermove", onMove, { passive: true })
    window.addEventListener("pointerdown", onDown, { passive: true })
    window.addEventListener("pointerup", onUp, { passive: true })
    document.addEventListener("pointerover", onOver, { passive: true })

    let raf = 0
    const tick = () => {
      raf = requestAnimationFrame(tick)

      // magnetic pull toward target centre
      let tx = mx
      let ty = my
      if (magnet) {
        const r = magnet.getBoundingClientRect()
        const cx = r.left + r.width / 2
        const cy = r.top + r.height / 2
        const dist = Math.hypot(mx - cx, my - cy)
        const max = 110 // --magnetic-distance
        if (dist < max) {
          const pull = 0.4 * (1 - dist / max)
          tx = mx + (cx - mx) * pull
          ty = my + (cy - my) * pull
          // nudge the element itself toward the cursor
          magnet.style.transform = `translate(${(mx - cx) * 0.12}px, ${
            (my - cy) * 0.12
          }px)`
        } else {
          magnet.style.transform = ""
        }
      }

      // lerp the ring
      rx += (tx - rx) * 0.2
      ry += (ty - ry) * 0.2

      // click punch
      const press = down ? 0.78 : 1
      scale += (targetScale * press - scale) * 0.22

      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${rx}px, ${ry}px) scale(${scale})`
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${mx}px, ${my}px)`
      }

      // trail: chain of followers
      let px = rx
      let py = ry
      for (let i = 0; i < trail.length; i++) {
        const p = trail[i]
        p.x += (px - p.x) * 0.35
        p.y += (py - p.y) * 0.35
        const el = trailRefs.current[i]
        if (el) {
          const s = 1 - i / trail.length
          el.style.transform = `translate(${p.x}px, ${p.y}px) scale(${s})`
          el.style.opacity = String(0.5 * s)
        }
        px = p.x
        py = p.y
      }
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerdown", onDown)
      window.removeEventListener("pointerup", onUp)
      document.removeEventListener("pointerover", onOver)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <>
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          ref={(el) => {
            trailRefs.current[i] = el
          }}
          className="oe-cursor-trail"
          aria-hidden
        />
      ))}
      <div ref={ringRef} className="oe-cursor-ring grid place-items-center" aria-hidden>
        <span
          ref={labelRef}
          className="font-mono text-[6px] font-medium uppercase tracking-widest text-white"
          style={{ mixBlendMode: "difference" }}
        />
      </div>
      <div ref={dotRef} className="oe-cursor-dot" aria-hidden />
    </>
  )
}
