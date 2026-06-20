import { useState, type FormEvent } from "react"
import { ArrowRight, Check } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useBoomerangCanvas } from "@/hooks/useBoomerangCanvas"
import { cn } from "@/lib/utils"

const VIDEO_SRC = "/boomerang.mp4"
const CARD_COUNT = 3

export function WaitlistHero() {
  const { videoRef, setCanvasRef } = useBoomerangCanvas(CARD_COUNT)
  const [joined, setJoined] = useState(false)

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    setJoined(true)
  }

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-[#0E1114] [background-image:radial-gradient(circle,rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:24px_24px]">
      {/* Navbar */}
      <nav className="flex shrink-0 items-center justify-between px-7 py-7">
        <span className="text-2xl font-semibold tracking-tight text-white [letter-spacing:-0.02em]">
          micro
        </span>
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="cursor-pointer rounded-full px-4 py-2 text-sm font-medium text-white/70 transition-colors duration-200 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
          >
            Login
          </button>
          <Button
            className="h-auto cursor-pointer rounded-full border border-white bg-black px-5 py-2 text-sm font-semibold text-white transition-all duration-200 hover:bg-black hover:opacity-90 active:scale-95"
          >
            Join the Waitlist
          </Button>
        </div>
      </nav>

      {/* Inner card */}
      <div className="relative mx-2 mb-2 flex min-h-0 flex-1 flex-col overflow-hidden rounded-[32px] bg-[#030404]">
        {/* Three-panel video (one video, three synced canvas slices) */}
        <div className="flex min-h-0 flex-1 gap-2 p-2 lg:p-5">
          {Array.from({ length: CARD_COUNT }).map((_, i) => (
            <div
              key={i}
              aria-hidden="true"
              className={cn(
                "relative flex-1 overflow-hidden rounded-[22px] bg-[#0b0d0f]",
                i > 0 && "hidden sm:block"
              )}
            >
              <canvas
                ref={setCanvasRef(i)}
                className="absolute inset-0 h-full w-full"
              />
            </div>
          ))}
        </div>

        {/* Hidden source-of-truth video */}
        <video
          ref={videoRef}
          src={VIDEO_SRC}
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          style={{
            position: "absolute",
            width: 1,
            height: 1,
            opacity: 0,
            left: -9999,
            top: -9999,
          }}
        />

        {/* Bottom fade */}
        <div
          className="pointer-events-none absolute bottom-0 left-0 right-0 z-10 h-[260px]"
          style={{
            background:
              "linear-gradient(to top, rgba(3,4,4,0.88) 0%, rgba(3,4,4,0.50) 45%, transparent 100%)",
          }}
        />

        {/* Hero text + CTA */}
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 flex flex-col gap-4 p-6 pb-10 md:flex-row md:items-end md:justify-between md:gap-0 md:p-8 md:pb-14">
          {/* Left — copy */}
          <div className="pointer-events-auto max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/70">
              <span className="size-1.5 rounded-full bg-emerald-400" />
              Private beta · Q3 2026
            </span>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.05] tracking-tight text-white [letter-spacing:-0.02em] md:text-5xl">
              Email, CRM, and projects.
              <br />
              One quiet workspace.
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/60 md:text-base">
              An all-in-one tool for email, CRM, project management and more that
              helps small teams run their entire workflow from a single, calm
              interface — no tab-juggling, no bloat.
            </p>
          </div>

          {/* Right — waitlist CTA */}
          <div className="pointer-events-auto w-full md:w-auto">
            {joined ? (
              <div className="flex items-center gap-3 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-5 py-3 text-sm font-medium text-emerald-300">
                <Check className="size-4" />
                You&apos;re on the list — we&apos;ll be in touch.
              </div>
            ) : (
              <form
                onSubmit={onSubmit}
                className="flex w-full items-center gap-2 md:w-auto"
              >
                <label htmlFor="waitlist-email" className="sr-only">
                  Email address
                </label>
                <Input
                  id="waitlist-email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  aria-label="Email address"
                  className="h-11 flex-1 rounded-full border-white/15 bg-white/5 px-5 text-white placeholder:text-white/40 focus-visible:border-white/40 focus-visible:ring-white/20 md:w-72 md:flex-none"
                />
                <Button
                  type="submit"
                  className="h-11 cursor-pointer rounded-full px-6 font-semibold transition-all duration-200 active:scale-95"
                >
                  Join
                  <ArrowRight />
                </Button>
              </form>
            )}
            <p className="mt-3 text-xs text-white/45">
              Join <span className="font-medium text-white/70">2,300+</span>{" "}
              founders &amp; teams already on the waitlist.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
