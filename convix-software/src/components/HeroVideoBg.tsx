import { useRef, useState } from "react"
import { cn } from "@/lib/utils"

/* Background video per spec: same-origin /hero.mp4 (downloaded in the Docker
   build stage), object-cover, muted/looping/inline. An animated CSS-gradient
   sits underneath and is only hidden once the video actually fires `playing`,
   so a slow/blocked video never shows a broken frame. */
export function HeroVideoBg({ className }: { className?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  return (
    <div className={cn("absolute inset-0 h-full w-full", className)}>
      {/* animated gradient fallback */}
      <div
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
        style={{
          background:
            "linear-gradient(115deg,#f6e7df 0%,#e9dfd6 30%,#d9d9d9 55%,#e7d3c6 80%,#f2e3da 100%)",
          backgroundSize: "220% 220%",
          animation: "float 12s ease-in-out infinite",
          opacity: playing ? 0 : 1,
          transition: "opacity 0.6s ease",
        }}
      />
      <video
        ref={videoRef}
        src="/hero.mp4"
        poster="https://images.unsplash.com/photo-1557683316-973673baf926?w=1600&q=60"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        disableRemotePlayback
        // @ts-expect-error vendor attrs per spec
        webkit-playsinline="true"
        x5-playsinline="true"
        aria-hidden="true"
        onPlaying={() => setPlaying(true)}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        style={{ opacity: playing ? 1 : 0, transition: "opacity 0.6s ease" }}
      />
      {/* spec: white/10 overlay above the video */}
      <div aria-hidden="true" className="absolute inset-0 bg-white/10" />
    </div>
  )
}
