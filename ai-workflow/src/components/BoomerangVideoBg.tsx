import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

type RVFCVideo = HTMLVideoElement & {
  requestVideoFrameCallback?: (cb: () => void) => number
}

const MAX_WIDTH = 960
const FPS = 30

/**
 * Boomerang background: play the source video once, capture every frame into
 * offscreen canvases (downscaled to 960px), then on `ended` replay them
 * forward-then-reverse at 30fps for a seamless, hypnotic loop. The animated
 * CSS-gradient fallback underneath only ever shows if the video never loads —
 * the canvas covers it the moment frames are ready, so there's no broken state.
 */
export function BoomerangVideoBg({
  src = "/hero.mp4",
  className,
}: {
  src?: string
  className?: string
}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const framesRef = useRef<HTMLCanvasElement[]>([])
  const [ready, setReady] = useState(false)

  const drawCover = (source: CanvasImageSource, sw: number, sh: number) => {
    const canvas = canvasRef.current
    if (!canvas || !sw || !sh) return
    const cw = canvas.clientWidth
    const ch = canvas.clientHeight
    if (canvas.width !== cw || canvas.height !== ch) {
      canvas.width = cw
      canvas.height = ch
    }
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    const da = cw / ch
    const fa = sw / sh
    let sX: number, sY: number, sW: number, sH: number
    if (fa > da) {
      sH = sh
      sW = sh * da
      sX = (sw - sW) / 2
      sY = 0
    } else {
      sW = sw
      sH = sw / da
      sX = 0
      sY = (sh - sH) / 2
    }
    ctx.drawImage(source, sX, sY, sW, sH, 0, 0, cw, ch)
  }

  // Capture pass
  useEffect(() => {
    const video = videoRef.current as RVFCVideo | null
    if (!video) return
    let cancelled = false
    let intervalId = 0
    const frames: HTMLCanvasElement[] = []
    const hasRVFC = typeof video.requestVideoFrameCallback === "function"

    const capture = () => {
      const vw = video.videoWidth
      const vh = video.videoHeight
      if (!vw || !vh) return
      const scale = Math.min(1, MAX_WIDTH / vw)
      const w = Math.max(1, Math.round(vw * scale))
      const h = Math.max(1, Math.round(vh * scale))
      const f = document.createElement("canvas")
      f.width = w
      f.height = h
      const fctx = f.getContext("2d")
      if (!fctx) return
      fctx.drawImage(video, 0, 0, w, h)
      frames.push(f)
    }

    const onFrame = () => {
      if (cancelled) return
      capture()
      video.requestVideoFrameCallback!(onFrame)
    }

    const onEnded = () => {
      cancelled = true
      if (intervalId) clearInterval(intervalId)
      if (frames.length > 0) {
        framesRef.current = frames
        setReady(true)
      }
    }

    const start = () => {
      const p = video.play()
      if (p && typeof p.catch === "function") p.catch(() => {})
      if (hasRVFC) video.requestVideoFrameCallback!(onFrame)
      else intervalId = window.setInterval(() => !cancelled && capture(), 1000 / 60)
    }

    video.addEventListener("ended", onEnded)
    if (video.readyState >= 2) start()
    else video.addEventListener("loadeddata", start, { once: true })

    return () => {
      cancelled = true
      if (intervalId) clearInterval(intervalId)
      video.removeEventListener("ended", onEnded)
    }
  }, [])

  // Boomerang playback
  useEffect(() => {
    if (!ready) return
    const frames = framesRef.current
    if (frames.length === 0) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) {
      const f = frames[0]
      drawCover(f, f.width, f.height)
      return
    }
    let rafId = 0
    let idx = 0
    let dir = 1
    let last = 0
    const interval = 1000 / FPS
    const loop = (ts: number) => {
      rafId = requestAnimationFrame(loop)
      if (ts - last < interval) return
      last = ts
      const f = frames[idx]
      drawCover(f, f.width, f.height)
      idx += dir
      if (idx >= frames.length - 1) {
        idx = frames.length - 1
        dir = -1
      } else if (idx <= 0) {
        idx = 0
        dir = 1
      }
    }
    rafId = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(rafId)
  }, [ready])

  return (
    <div className={cn("absolute inset-0 h-full w-full", className)}>
      <video
        ref={videoRef}
        src={src}
        autoPlay
        muted
        playsInline
        crossOrigin="anonymous"
        aria-hidden="true"
        className="h-full w-full object-cover"
        style={{ display: ready ? "none" : "block" }}
      />
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="h-full w-full object-cover"
        style={{ display: ready ? "block" : "none" }}
      />
    </div>
  )
}
