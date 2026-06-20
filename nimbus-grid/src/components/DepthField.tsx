import { useEffect, useRef } from "react"

/**
 * Dimensional Layering — the deepest plane.
 * A fixed field of blurred warm-gold blobs + a faint grid, parallaxed by the
 * pointer so the background literally sits behind the content in 3D space.
 */
export function DepthField() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) return
    const el = ref.current
    if (!el) return
    let raf = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth - 0.5) * 2
        const y = (e.clientY / window.innerHeight - 0.5) * 2
        el.style.setProperty("--px", String(x))
        el.style.setProperty("--py", String(y))
      })
    }
    window.addEventListener("pointermove", onMove)
    return () => {
      window.removeEventListener("pointermove", onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div ref={ref} className="depth-field" aria-hidden>
      <div className="grid-overlay absolute inset-0 opacity-60" />
      <div
        className="depth-blob float-soft"
        style={{
          width: 520,
          height: 520,
          top: "-8%",
          left: "-6%",
          background: "radial-gradient(circle, rgba(255,216,121,0.55), transparent 70%)",
          transform: "translate(calc(var(--px,0)*28px), calc(var(--py,0)*28px))",
        }}
      />
      <div
        className="depth-blob"
        style={{
          width: 460,
          height: 460,
          bottom: "2%",
          right: "-4%",
          background: "radial-gradient(circle, rgba(234,208,154,0.4), transparent 70%)",
          transform: "translate(calc(var(--px,0)*-44px), calc(var(--py,0)*-44px))",
        }}
      />
      <div
        className="depth-blob"
        style={{
          width: 360,
          height: 360,
          top: "44%",
          left: "42%",
          opacity: 0.32,
          background: "radial-gradient(circle, rgba(77,63,36,0.9), transparent 70%)",
          transform: "translate(calc(var(--px,0)*16px), calc(var(--py,0)*16px))",
        }}
      />
    </div>
  )
}
