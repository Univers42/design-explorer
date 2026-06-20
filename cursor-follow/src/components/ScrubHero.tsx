import { useEffect, useRef, useState } from "react"
import { ArrowDownRight, MousePointer2 } from "lucide-react"

/**
 * ScrubHero — Swiss Modernism 2.0 showpiece.
 *
 * Mouse-scrub video background: the video never autoplays. As the cursor moves
 * horizontally across the viewport we accumulate a target time and chain native
 * seeks (one seek at a time) so the timeline stays frame-accurate.
 *
 * The video sits inside a strict grid panel framed by hairline rules, with an
 * animated-gradient fallback that the video only covers once it fires `playing`
 * (here, once the first frame is ready / first seek resolves). Reduced-motion
 * users get the static first frame, no scrubbing.
 */
const SENSITIVITY = 0.8

export default function ScrubHero() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const targetTime = useRef(0)
  const isSeeking = useRef(false)
  const prevX = useRef<number | null>(null)
  const [ready, setReady] = useState(false)
  const [coord, setCoord] = useState({ x: 50, y: 50 })

  useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const video = videoRef.current
    if (!video) return

    const onLoaded = () => {
      try {
        video.pause()
        video.currentTime = 0
      } catch {
        /* noop */
      }
    }
    const onReady = () => setReady(true)

    // Chain seeks: when one completes, if the target diverged, seek again.
    const onSeeked = () => {
      isSeeking.current = false
      const v = videoRef.current
      if (!v || !v.duration) return
      if (Math.abs(targetTime.current - v.currentTime) > 0.01) {
        isSeeking.current = true
        v.currentTime = targetTime.current
      }
      if (!ready) setReady(true)
    }

    const onMove = (e: MouseEvent) => {
      // live coordinate read-out (cosmetic, cheap)
      setCoord({
        x: Math.round((e.clientX / window.innerWidth) * 100),
        y: Math.round((e.clientY / window.innerHeight) * 100),
      })

      const v = videoRef.current
      if (!v || !v.duration || reduce) return

      if (prevX.current === null) {
        prevX.current = e.clientX
        return
      }
      const delta = (e.clientX - prevX.current) / window.innerWidth
      prevX.current = e.clientX

      const offset = delta * SENSITIVITY * v.duration
      let next = targetTime.current + offset
      if (next < 0) next = 0
      if (next > v.duration) next = v.duration
      targetTime.current = next

      if (!isSeeking.current) {
        isSeeking.current = true
        v.currentTime = targetTime.current
      }
    }

    video.addEventListener("loadedmetadata", onLoaded)
    video.addEventListener("loadeddata", onReady)
    video.addEventListener("canplay", onReady)
    video.addEventListener("seeked", onSeeked)
    window.addEventListener("mousemove", onMove)

    return () => {
      video.removeEventListener("loadedmetadata", onLoaded)
      video.removeEventListener("loadeddata", onReady)
      video.removeEventListener("canplay", onReady)
      video.removeEventListener("seeked", onSeeked)
      window.removeEventListener("mousemove", onMove)
    }
  }, [ready])

  return (
    <section id="top" className="relative border-b border-ink">
      <div className="swiss-container">
        <div className="swiss-grid items-stretch gap-y-0">
          {/* Left rail: title block (col-span shifts on breakpoints) */}
          <div className="col-span-12 lg:col-span-5 flex flex-col justify-between border-ink lg:border-r lg:pr-8 pt-28 pb-10 lg:py-32">
            <div>
              <div className="mono-label text-signal mb-6 flex items-center gap-2">
                <MousePointer2 className="size-3.5" />
                Pointer Motion Engine / v2.0
              </div>
              <h1 className="text-[clamp(2.75rem,7vw,5.5rem)] font-extrabold">
                It moves
                <br />
                with the
                <br />
                <span className="text-signal">cursor.</span>
              </h1>
              <p className="mt-8 max-w-md text-base md:text-lg text-ink-2 leading-relaxed">
                Cursor Follow binds the mouse to anything — a video timeline, a
                parallax stack, a magnetic target. One typed hook, a single
                animation loop, zero re-renders. Built on the Swiss grid.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a href="#pricing" className="btn-signal">
                Get the engine
                <ArrowDownRight className="size-4" />
              </a>
              <a href="#engine" className="btn-ink">
                See it scrub
              </a>
            </div>
          </div>

          {/* Right rail: the scrub stage */}
          <div className="col-span-12 lg:col-span-7 relative lg:pl-0">
            <div className="relative h-[58vh] min-h-[420px] lg:h-full lg:min-h-[640px] overflow-hidden border-l-0 lg:border-l-0">
              {/* animated-gradient fallback (covered once `ready`) */}
              <div
                aria-hidden
                className="absolute inset-0 bg-[conic-gradient(from_220deg_at_50%_50%,#e2231a,#0a0a0a,#5b5b58,#e2231a)] opacity-90 transition-opacity duration-700"
                style={{ opacity: ready ? 0 : 0.9 }}
              />
              <video
                ref={videoRef}
                muted
                playsInline
                preload="auto"
                className="absolute inset-0 h-full w-full object-cover grayscale-[0.15] contrast-[1.05]"
              >
                <source src="/scrub.mp4" type="video/mp4" />
              </video>

              {/* duotone wash to keep it on-brand */}
              <div
                aria-hidden
                className="absolute inset-0 mix-blend-multiply bg-[linear-gradient(180deg,rgba(244,244,242,0)_55%,rgba(244,244,242,0.85)_100%)]"
              />

              {/* Cursor read-out HUD — Swiss data labels */}
              <div className="absolute left-4 top-4 mono-label bg-paper text-ink border border-ink px-2 py-1">
                MOVE → SCRUB
              </div>
              <div className="absolute right-4 top-4 mono-label bg-signal text-white px-2 py-1">
                X:{String(coord.x).padStart(3, "0")} Y:
                {String(coord.y).padStart(3, "0")}
              </div>
              <div className="absolute left-4 bottom-4 mono-label bg-paper text-ink border border-ink px-2 py-1">
                {ready ? "FRAME READY" : "LOADING…"}
              </div>

              {/* corner ticks */}
              <span className="pointer-events-none absolute left-2 top-2 h-3 w-3 border-l-2 border-t-2 border-paper" />
              <span className="pointer-events-none absolute right-2 bottom-2 h-3 w-3 border-b-2 border-r-2 border-paper" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
