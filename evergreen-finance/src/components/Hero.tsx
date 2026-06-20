import { ArrowRight, Star, TrendingUp } from "lucide-react"
import { BoomerangVideoBg } from "./BoomerangVideoBg"
import { FadeUp } from "./FadeUp"

export function Hero() {
  const scrollTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 pb-16 pt-28 sm:px-6"
    >
      {/* Animated gradient fallback (always painted, video covers it once ready) */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, #1a2e1f 0%, #08150c 40%, #4a4a4a 100%)",
        }}
      />

      {/* Boomerang video — rendered RAW: grayscale, high contrast, scaled */}
      <div className="absolute inset-0 origin-center scale-[1.08]">
        <BoomerangVideoBg
          src="/boomerang.mp4"
          className="[&_canvas]:[filter:grayscale(0.55)_contrast(1.25)_sepia(0.18)_brightness(0.78)] [&_video]:[filter:grayscale(0.55)_contrast(1.25)_sepia(0.18)_brightness(0.78)]"
        />
      </div>

      {/* Paper + halftone overlay so the video reads like a photocopied scan */}
      <div
        aria-hidden
        className="absolute inset-0 mix-blend-multiply"
        style={{
          backgroundImage:
            "radial-gradient(rgba(26,26,26,0.5) 1px, transparent 1.4px)",
          backgroundSize: "4px 4px",
          opacity: 0.35,
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(250,248,242,0.18) 0%, rgba(8,21,12,0.45) 60%, rgba(8,21,12,0.7) 100%)",
        }}
      />

      {/* Scattered scrap stickers */}
      <FadeUp
        immediate
        delay={0.5}
        className="absolute left-4 top-28 hidden lg:block"
      >
        <div className="sketch-box-2 shadow-stamp-clay rot-3 bg-paper px-3 py-2">
          <p className="font-hand text-lg leading-none text-clay">
            no fine print!
          </p>
        </div>
      </FadeUp>
      <FadeUp
        immediate
        delay={0.6}
        className="absolute right-6 top-40 hidden lg:block"
      >
        <div className="sketch-box shadow-stamp-kraft rot-4 flex items-center gap-2 bg-highlight px-3 py-2">
          <TrendingUp className="size-4 text-marker" />
          <p className="font-mono-raw text-xs font-bold text-marker">+4.61% APY</p>
        </div>
      </FadeUp>

      {/* CONTENT */}
      <div className="relative z-10 flex flex-col items-center text-center">
        {/* eyebrow scrap */}
        <FadeUp immediate>
          <div className="tape sketch-box rot-1 relative mb-7 bg-paper px-4 py-1.5">
            <p className="flex items-center gap-1.5 font-mono-raw text-[11px] font-bold uppercase tracking-[0.18em] text-marker">
              <Star className="size-3 fill-clay text-clay" />
              Money, unfiltered.
            </p>
          </div>
        </FadeUp>

        {/* Heading */}
        <FadeUp immediate delay={0.1}>
          <h1 className="max-w-4xl font-display text-[2.6rem] font-extrabold leading-[0.95] tracking-tight text-paper sm:text-6xl md:text-7xl">
            Own your money &amp;
            <br />
            build the wealth
            <br />
            <span className="relative inline-block">
              <span className="marker-clay text-marker">you deserve</span>
              {/* hand-drawn underline */}
              <svg
                aria-hidden
                viewBox="0 0 360 24"
                className="absolute -bottom-3 left-0 w-full"
                preserveAspectRatio="none"
              >
                <path
                  d="M4 14 C 70 4, 140 22, 200 11 S 320 4, 356 16"
                  fill="none"
                  stroke="#f6e05e"
                  strokeWidth="6"
                  strokeLinecap="round"
                  style={{
                    strokeDasharray: 600,
                    animation: "dash-draw 1.1s ease-out 0.5s both",
                  }}
                />
              </svg>
            </span>
          </h1>
        </FadeUp>

        {/* Subtext */}
        <FadeUp immediate delay={0.25}>
          <p className="mt-9 max-w-md font-mono-raw text-sm leading-relaxed text-paper/85 sm:text-base">
            Step into a smarter way to bank, save and grow — straight from your
            pocket. No gloss, no asterisks. Just the raw truth about your wealth.
          </p>
        </FadeUp>

        {/* Buttons */}
        <FadeUp immediate delay={0.4}>
          <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row">
            <button
              onClick={() => scrollTo("#reach")}
              className="press raw-btn group inline-flex items-center gap-2 border-[2.5px] border-marker bg-highlight px-7 py-3.5 font-mono-raw text-sm font-bold text-marker shadow-stamp"
            >
              Open an account
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => scrollTo("#explore")}
              className="press raw-btn border-[2.5px] border-paper bg-transparent px-7 py-3.5 font-mono-raw text-sm font-bold text-paper"
              style={{ boxShadow: "5px 5px 0 0 rgba(250,248,242,0.6)" }}
            >
              See how it works
            </button>
          </div>
        </FadeUp>

        {/* handwritten footnote */}
        <FadeUp immediate delay={0.6}>
          <p className="mt-7 font-hand text-xl text-paper/90 rot-1">
            * yes, the 0 fees thing is for real ↓
          </p>
        </FadeUp>
      </div>
    </section>
  )
}
