import { useEffect, useRef, useState } from "react"

const SPOTLIGHT_R = 260

type Props = {
  cursor: { x: number; y: number }
  /** same-origin reveal image */
  image: string
  active: boolean
}

/**
 * Spotlight reveal: a hidden canvas paints a radial-gradient disc at the
 * cursor, exported to a data-URL and used as a CSS mask over a hidden
 * background image. Drag the light around to "reveal" what's beneath.
 */
export default function RevealLayer({ cursor, image, active }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [mask, setMask] = useState<string>("")

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    resize()
    window.addEventListener("resize", resize)
    return () => window.removeEventListener("resize", resize)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    ctx.clearRect(0, 0, canvas.width, canvas.height)
    if (active) {
      const g = ctx.createRadialGradient(
        cursor.x,
        cursor.y,
        0,
        cursor.x,
        cursor.y,
        SPOTLIGHT_R
      )
      g.addColorStop(0, "rgba(255,255,255,1)")
      g.addColorStop(0.4, "rgba(255,255,255,1)")
      g.addColorStop(0.6, "rgba(255,255,255,0.75)")
      g.addColorStop(0.75, "rgba(255,255,255,0.4)")
      g.addColorStop(0.88, "rgba(255,255,255,0.12)")
      g.addColorStop(1, "rgba(255,255,255,0)")
      ctx.fillStyle = g
      ctx.beginPath()
      ctx.arc(cursor.x, cursor.y, SPOTLIGHT_R, 0, Math.PI * 2)
      ctx.fill()
    }
    setMask(canvas.toDataURL())
  }, [cursor.x, cursor.y, active])

  return (
    <>
      <canvas ref={canvasRef} className="hidden" aria-hidden />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat opacity-95 mix-blend-luminosity"
        style={{
          backgroundImage: `url(${image})`,
          WebkitMaskImage: mask ? `url(${mask})` : "none",
          maskImage: mask ? `url(${mask})` : "none",
          WebkitMaskSize: "100% 100%",
          maskSize: "100% 100%",
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
        }}
      />
    </>
  )
}
