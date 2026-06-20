import { useEffect, useRef, useState } from "react"
import Hls from "hls.js"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { cn } from "@/lib/utils"

gsap.registerPlugin(ScrollTrigger)

type Props = {
  src: string
  className?: string
}

/**
 * Full-screen fixed video background that SCRUBS playback position from scroll:
 * top of page = frame 0, bottom = last frame. Uses hls.js (native HLS on Safari).
 * If the stream never reaches a playable state the animated neon-canopy gradient
 * underneath stays visible, so the hero is never a broken player.
 */
export function ScrollVideo({ src, className }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [progress, setProgress] = useState(0)
  const [ready, setReady] = useState(false)
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    const wrap = wrapRef.current
    if (!video || !wrap) return

    let hls: Hls | null = null
    let st: ScrollTrigger | null = null
    let currentTarget = 0
    let seekPending = false

    const doSeek = () => {
      if (!Number.isFinite(video.duration) || video.duration <= 0) return
      if (!video.seeking) {
        try {
          video.currentTime = currentTarget
        } catch {
          /* ignore transient seek errors */
        }
      } else {
        seekPending = true
      }
    }

    const onSeeked = () => {
      if (seekPending) {
        seekPending = false
        doSeek()
      }
    }
    video.addEventListener("seeked", onSeeked)

    const setupScrub = () => {
      const duration = video.duration
      if (!Number.isFinite(duration) || duration <= 0) return
      st = ScrollTrigger.create({
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          currentTarget = self.progress * duration
          doSeek()
        },
      })
    }

    const onCanPlay = () => {
      setReady(true)
      setRevealed(true)
      setupScrub()
    }
    video.addEventListener("canplay", onCanPlay, { once: true })

    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      // Safari / native HLS
      video.src = src
      video.addEventListener(
        "loadedmetadata",
        () => {
          setReady(true)
          setupScrub()
        },
        { once: true }
      )
    } else if (Hls.isSupported()) {
      hls = new Hls({
        maxBufferLength: 120,
        maxMaxBufferLength: 600,
        maxBufferSize: 200 * 1024 * 1024,
        startPosition: 0,
        capLevelToPlayerSize: false,
        startLevel: -1,
        autoStartLoad: true,
        enableWorker: true,
      })
      hls.loadSource(src)
      hls.attachMedia(video)
      hls.on(Hls.Events.MANIFEST_PARSED, (_e, data) => {
        const maxLevel = data.levels.length - 1
        if (hls) {
          hls.currentLevel = maxLevel
          hls.startLevel = maxLevel
        }
      })
      hls.on(Hls.Events.FRAG_BUFFERED, () => {
        if (!hls) return
        const d = video.duration
        if (Number.isFinite(d) && d > 0 && video.buffered.length) {
          const end = video.buffered.end(video.buffered.length - 1)
          setProgress(Math.min(100, Math.round((end / d) * 100)))
        }
      })
      hls.on(Hls.Events.ERROR, (_e, data) => {
        if (data.fatal) {
          // give up on the stream; gradient fallback remains visible
          setReady(true)
        }
      })
    } else {
      setReady(true)
    }

    // Mouse parallax on the video wrapper
    const onMove = (e: MouseEvent) => {
      const moveX = (e.clientX / window.innerWidth - 0.5) * 2
      const moveY = (e.clientY / window.innerHeight - 0.5) * 2
      gsap.to(wrap, {
        x: moveX * -30,
        y: moveY * -30,
        duration: 1.5,
        ease: "power2.out",
      })
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!reduce) window.addEventListener("mousemove", onMove)

    // safety: never leave a loading veil up forever
    const failsafe = window.setTimeout(() => setReady(true), 6000)

    return () => {
      window.clearTimeout(failsafe)
      video.removeEventListener("seeked", onSeeked)
      if (!reduce) window.removeEventListener("mousemove", onMove)
      if (st) st.kill()
      if (hls) hls.destroy()
    }
  }, [src])

  return (
    <>
      {/* Loading veil */}
      {!ready && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
          <div className="text-2xl font-sans tracking-tight text-white">
            <span className="neon-grad font-bold">Urban Jungle</span>{" "}
            <span className="text-fg-faint">loading {progress}%</span>
          </div>
        </div>
      )}

      <div
        ref={wrapRef}
        className={cn(
          "fixed top-0 left-0 z-0 h-full w-full origin-center scale-[1.05]",
          className
        )}
      >
        {/* Animated neon-canopy fallback (always present, behind the video) */}
        <div className="absolute inset-0 bg-black" />
        <div className="canopy canopy-1 animate-pulse-glow left-[-10%] top-[-10%] h-[60vh] w-[60vh]" />
        <div className="canopy canopy-2 animate-pulse-glow right-[-12%] top-[20%] h-[55vh] w-[55vh]" />
        <div className="canopy canopy-3 animate-pulse-glow bottom-[-12%] left-[30%] h-[50vh] w-[50vh]" />

        <video
          ref={videoRef}
          muted
          playsInline
          crossOrigin="anonymous"
          aria-hidden="true"
          className="h-full w-full scale-[1.35] object-cover transition-opacity duration-1000"
          style={{ opacity: revealed ? 1 : 0 }}
        />
      </div>
    </>
  )
}
