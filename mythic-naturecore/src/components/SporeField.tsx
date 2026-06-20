import { useEffect, useRef } from "react"

/**
 * Generative biomimetic canvas: drifting "spores" that pulse (breathe) and
 * link into cellular filaments when near each other. Physics-based motion,
 * respects prefers-reduced-motion. This is the generative-art core of the
 * Biomimetic / Organic 2.0 hero.
 */
export function SporeField() {
  const ref = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    let w = 0
    let h = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)

    type Spore = {
      x: number
      y: number
      vx: number
      vy: number
      r: number
      hue: number
      phase: number
    }
    let spores: Spore[] = []

    const palette = [150, 165, 178, 330] // chlorophyll, biolum, cyan, cellular pink

    const resize = () => {
      w = canvas.clientWidth
      h = canvas.clientHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(72, Math.max(28, (w * h) / 16000)))
      spores = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: 1.4 + Math.random() * 2.6,
        hue: palette[(Math.random() * palette.length) | 0],
        phase: Math.random() * Math.PI * 2,
      }))
    }

    let raf = 0
    let t = 0
    const linkDist = 132

    const draw = () => {
      t += 0.012
      ctx.clearRect(0, 0, w, h)

      // filaments
      for (let i = 0; i < spores.length; i++) {
        for (let j = i + 1; j < spores.length; j++) {
          const a = spores[i]
          const b = spores[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d = Math.hypot(dx, dy)
          if (d < linkDist) {
            const alpha = (1 - d / linkDist) * 0.32
            ctx.strokeStyle = `hsla(${(a.hue + b.hue) / 2}, 90%, 62%, ${alpha})`
            ctx.lineWidth = 0.8
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }

      // spores (breathing pulse)
      for (const s of spores) {
        if (!reduced) {
          s.x += s.vx
          s.y += s.vy
          if (s.x < -20) s.x = w + 20
          if (s.x > w + 20) s.x = -20
          if (s.y < -20) s.y = h + 20
          if (s.y > h + 20) s.y = -20
        }
        const pulse = 1 + Math.sin(t + s.phase) * 0.35
        const rr = s.r * pulse
        const grad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, rr * 5)
        grad.addColorStop(0, `hsla(${s.hue}, 100%, 70%, 0.9)`)
        grad.addColorStop(1, `hsla(${s.hue}, 100%, 60%, 0)`)
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(s.x, s.y, rr * 5, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = `hsla(${s.hue}, 100%, 82%, 0.95)`
        ctx.beginPath()
        ctx.arc(s.x, s.y, rr, 0, Math.PI * 2)
        ctx.fill()
      }

      if (!reduced) raf = requestAnimationFrame(draw)
    }

    resize()
    draw()
    window.addEventListener("resize", resize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("resize", resize)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
    />
  )
}
