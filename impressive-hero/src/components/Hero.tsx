import { ArrowRight, ChevronDown, Sparkles } from "lucide-react"
import VideoBg from "./VideoBg"
import AnimatedHeading from "./AnimatedHeading"
import { stats } from "@/data"

export default function Hero() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section
      id="top"
      className="relative min-h-screen overflow-hidden crt-scanlines"
    >
      <VideoBg />

      {/* faint top scanline ribbon (CRT flicker) */}
      <div className="crt-flicker pointer-events-none absolute inset-0 z-20" />

      <div className="relative z-20 mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-5 pt-28 pb-24 text-center sm:px-6">
        {/* eyebrow chip */}
        <div className="mb-7 inline-flex items-center gap-2 rounded-full rf-panel px-4 py-1.5 glow-pink">
          <Sparkles className="size-3.5 text-pink" />
          <span className="font-mono-rf text-[10px] uppercase tracking-[0.32em] text-pink">
            Retro-Futurist Venture Studio · EST 2049
          </span>
        </div>

        {/* Headline — chrome retro-future display, char-by-char reveal */}
        <AnimatedHeading
          text={"SHAPING TOMORROW\nWITH VISION + ACTION"}
          className="font-display font-black uppercase chrome-text text-3xl leading-[1.05] sm:text-5xl lg:text-6xl xl:text-7xl"
          style={{ letterSpacing: "0.01em" }}
          delay={250}
          charDelay={26}
        />

        {/* glitch sub-mark */}
        <div className="mt-5 mb-2">
          <span
            data-text="// WE BACK THE FUTURE"
            className="glitch font-mono-rf text-xs uppercase tracking-[0.34em] text-cyan sm:text-sm"
          >
            // WE BACK THE FUTURE
          </span>
        </div>

        <p className="mt-3 max-w-xl font-mono-rf text-sm text-muted-foreground sm:text-base">
          We back visionaries and craft ventures that define what comes next —
          neon-soaked conviction capital for builders racing toward 2049.
        </p>

        {/* CTAs */}
        <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
          <button
            onClick={() => go("#contact")}
            className="group inline-flex items-center gap-2 rounded-sm bg-cyan px-7 py-3 font-mono-rf text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground glow-cyan transition-transform hover:scale-[1.04] active:scale-95 cursor-pointer"
          >
            Start a Chat
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </button>
          <button
            onClick={() => go("#building")}
            className="inline-flex items-center gap-2 rounded-sm border border-pink/60 bg-transparent px-7 py-3 font-mono-rf text-xs font-bold uppercase tracking-[0.2em] text-pink transition-all hover:glow-pink hover:bg-pink/10 active:scale-95 cursor-pointer"
          >
            Explore Now
          </button>
        </div>

        {/* stat readout strip */}
        <div className="mt-14 grid w-full max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-md border border-[rgba(0,240,255,0.18)] bg-[rgba(0,240,255,0.06)] sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-[#07051a]/80 px-3 py-4">
              <div className="font-display text-xl font-black neon-cyan sm:text-2xl">
                {s.value}
              </div>
              <div className="mt-1 font-mono-rf text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* bottom tagline pill */}
      <button
        onClick={() => go("#story")}
        aria-label="Scroll to story"
        className="absolute bottom-6 left-1/2 z-20 inline-flex -translate-x-1/2 items-center gap-2 rounded-full rf-panel px-4 py-2 font-mono-rf text-[10px] uppercase tracking-[0.26em] text-cyan glow-cyan cursor-pointer"
      >
        Scroll the timeline
        <ChevronDown className="size-3.5 animate-bounce" />
      </button>
    </section>
  )
}
