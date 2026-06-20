import { useEffect, useRef, useState } from "react"

type VideoFrameCb = (now: number, metadata: unknown) => void
type RVFCVideo = HTMLVideoElement & {
  requestVideoFrameCallback?: (cb: VideoFrameCb) => number
}

const MAX_CAPTURE_WIDTH = 960
const FPS = 30

/**
 * Drives N synced <canvas> slices from a single offscreen <video> using a
 * frame-captured boomerang loop (forward then reverse) — no `currentTime`
 * seeking, which lags badly.
 *
 * Flow:
 *  1. Play the video forward once. Capture every unique frame (via
 *     requestVideoFrameCallback, rAF fallback) into a downscaled offscreen
 *     canvas. While capturing, the live frame is also drawn so playback is
 *     visible immediately.
 *  2. On `ended`, freeze the captured frames.
 *  3. Run a 30 FPS rAF loop that ping-pongs an index through the frames.
 *
 * Each rendered frame is "cover"-fitted across the visible canvases treated as
 * one continuous surface, then sliced per canvas.
 */
export function useBoomerangCanvas(count: number) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRefs = useRef<(HTMLCanvasElement | null)[]>([])
  const framesRef = useRef<HTMLCanvasElement[]>([])
  const [ready, setReady] = useState(false)

  const setCanvasRef = (i: number) => (el: HTMLCanvasElement | null) => {
    canvasRefs.current[i] = el
  }

  // Draw `source` (a <video> or a frame <canvas>) cover-fitted across the
  // currently-visible canvases, sliced one column per canvas.
  const renderSliced = (
    source: CanvasImageSource,
    srcW: number,
    srcH: number
  ) => {
    const canvases = (canvasRefs.current.filter(Boolean) as HTMLCanvasElement[])
      .filter((c) => c.clientWidth > 0 && c.clientHeight > 0)
    const n = canvases.length
    if (!n || !srcW || !srcH) return

    canvases.forEach((canvas, i) => {
      const cw = canvas.clientWidth
      const ch = canvas.clientHeight
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw
        canvas.height = ch
      }
      const ctx = canvas.getContext("2d")
      if (!ctx) return

      // Treat the n visible canvases as one continuous cover-fitted surface.
      const W = cw * n
      const H = ch
      const displayAspect = W / H
      const frameAspect = srcW / srcH

      let sw: number
      let sh: number
      let sx: number
      let sy: number
      if (frameAspect > displayAspect) {
        sh = srcH
        sw = srcH * displayAspect
        sx = (srcW - sw) / 2
        sy = 0
      } else {
        sw = srcW
        sh = srcW / displayAspect
        sx = 0
        sy = (srcH - sh) / 2
      }

      const sliceW = sw / n
      const sliceX = sx + sliceW * i
      ctx.drawImage(source, sliceX, sy, sliceW, sh, 0, 0, cw, ch)
    })
  }

  // --- Phase 1 & 2: play forward once and capture frames ---
  useEffect(() => {
    const video = videoRef.current as RVFCVideo | null
    if (!video) return

    let cancelled = false
    let rafId = 0
    const frames: HTMLCanvasElement[] = []
    const hasRVFC = typeof video.requestVideoFrameCallback === "function"

    const captureFrame = () => {
      const vw = video.videoWidth
      const vh = video.videoHeight
      if (!vw || !vh) return
      const scale = Math.min(1, MAX_CAPTURE_WIDTH / vw)
      const w = Math.max(1, Math.round(vw * scale))
      const h = Math.max(1, Math.round(vh * scale))
      const frame = document.createElement("canvas")
      frame.width = w
      frame.height = h
      const fctx = frame.getContext("2d")
      if (!fctx) return
      fctx.drawImage(video, 0, 0, w, h)
      frames.push(frame)
      // Live preview while still capturing.
      renderSliced(video, vw, vh)
    }

    const onFrame = () => {
      if (cancelled) return
      captureFrame()
      if (hasRVFC) video.requestVideoFrameCallback!(onFrame)
      else rafId = requestAnimationFrame(onFrame)
    }

    const onEnded = () => {
      cancelled = true
      if (frames.length > 0) {
        framesRef.current = frames
        setReady(true)
      }
    }

    const start = () => {
      const p = video.play()
      if (p && typeof p.catch === "function") p.catch(() => {})
      if (hasRVFC) video.requestVideoFrameCallback!(onFrame)
      else rafId = requestAnimationFrame(onFrame)
    }

    video.addEventListener("ended", onEnded)
    if (video.readyState >= 2) start()
    else video.addEventListener("loadeddata", start, { once: true })

    return () => {
      cancelled = true
      cancelAnimationFrame(rafId)
      video.removeEventListener("ended", onEnded)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // --- Phase 3: boomerang render loop (or a static frame if reduced motion) ---
  useEffect(() => {
    if (!ready) return
    const frames = framesRef.current
    if (frames.length === 0) return

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (reduce) {
      const mid = frames[Math.floor(frames.length / 2)]
      const draw = () => renderSliced(mid, mid.width, mid.height)
      draw()
      window.addEventListener("resize", draw)
      return () => window.removeEventListener("resize", draw)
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
      const frame = frames[idx]
      renderSliced(frame, frame.width, frame.height)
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready])

  return { videoRef, setCanvasRef, ready, count }
}
