import { ArrowUpRight } from "lucide-react"
import { HlsVideoBg } from "./HlsVideoBg"

const HLS_SRC =
  "https://stream.mux.com/Q3hYHAcLU82ceOUgwDeO4HiwOc3WZn9JD02PugwzxHOI.m3u8"

const smallText = "text-[10px] font-bold uppercase tracking-widest"
const eyebrow = "text-[9px] font-bold uppercase tracking-[0.3em]"

export function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen w-full overflow-hidden bg-black font-sans text-white selection:bg-white/20"
    >
      {/* SVG mask definitions for the EMBER cutout */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          {/* Mobile mask */}
          <mask id="emberMaskMobile">
            <rect width="100%" height="100%" fill="white" />
            <text
              x="0"
              y="115"
              textLength="100%"
              lengthAdjust="spacingAndGlyphs"
              className="font-[900] tracking-tighter"
              style={{ fontSize: "130px" }}
              fill="black"
            >
              EMBER
            </text>
          </mask>
          {/* Desktop mask */}
          <mask id="emberMaskDesktop">
            <rect width="100%" height="100%" fill="white" />
            <text
              x="0"
              y="115"
              textLength="100%"
              lengthAdjust="spacingAndGlyphs"
              className="font-[900] tracking-tighter"
              style={{ fontSize: "130px" }}
              fill="black"
            >
              EMBER
            </text>
          </mask>
        </defs>
      </svg>

      {/* 1. Background video (z-0) */}
      <HlsVideoBg
        src={HLS_SRC}
        className="z-0"
        mirror
        rate={0.7}
      />
      {/* readability scrim */}
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-black/70 via-black/20 to-black/30" />

      {/* 2. Split panels (z-10) */}
      <div className="absolute inset-0 z-10 flex flex-col overflow-y-auto pointer-events-none scrollbar-hide lg:flex-row lg:overflow-hidden">
        {/* Left panel — EMBER cutout */}
        <div className="relative flex min-h-screen w-full flex-col overflow-hidden border-b border-white/5 pointer-events-auto lg:h-full lg:w-1/2 lg:border-b-0 lg:border-r">
          {/* Blur layer with EMBER mask — letters cut a clear hole revealing the video */}
          <div
            className="absolute inset-0 hidden lg:block"
            style={{
              backgroundColor: "rgba(131, 131, 131, 0.3)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              maskImage: "url(#emberMaskDesktop)",
              WebkitMaskImage: "url(#emberMaskDesktop)",
            }}
          />
          <div
            className="absolute inset-0 block lg:hidden"
            style={{
              backgroundColor: "rgba(131, 131, 131, 0.3)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              maskImage: "url(#emberMaskMobile)",
              WebkitMaskImage: "url(#emberMaskMobile)",
            }}
          />

          {/* Content stack */}
          <div className="relative z-20 flex h-full flex-col px-6 pt-[12vh] md:px-12 lg:pt-[8vh]">
            {/* Spacer matching the EMBER SVG cutout */}
            <div className="h-[20vh] lg:h-[25vh]" />

            {/* Vertical line */}
            <div className="flex min-h-[100px] flex-grow flex-col pt-4">
              <div className="h-full w-px bg-white/20" />
            </div>

            {/* Footer block */}
            <div className="flex flex-col gap-6 pb-12 pt-4">
              <span className={`${eyebrow} text-white/40`}>About</span>
              <h2 className="text-xl font-normal leading-[1.3] text-white/90 md:text-2xl">
                We shape striking digital identities through bold contrasts and
                meaningful motion.
                <span className="text-white/50">
                  {" "}
                  Our design process transforms the primal into the powerful.
                </span>
              </h2>

              {/* Bottom row */}
              <div className="flex w-full flex-col items-start gap-8 border-t border-white/10 pt-8 sm:flex-row sm:items-end sm:justify-between">
                {/* Explore link cell */}
                <div className="flex flex-col gap-2">
                  <span className={`${smallText} text-white/40`}>
                    Double click and
                  </span>
                  <a
                    href="#work"
                    className={`group inline-flex cursor-pointer items-center gap-1 ${smallText} text-white transition-colors hover:text-ember focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/60`}
                  >
                    Explore Our Work
                    <ArrowUpRight className="size-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>

                {/* Social links cell */}
                <div className="flex flex-col gap-2">
                  <span className={`${smallText} text-white/40`}>Connect</span>
                  <div className="flex flex-col gap-1.5">
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noreferrer noopener"
                      className={`group inline-flex cursor-pointer items-center gap-2 ${smallText} text-white/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/60`}
                    >
                      <span className="size-1 rounded-full bg-white opacity-50 transition-opacity group-hover:opacity-100" />
                      Instagram
                    </a>
                    <a
                      href="https://telegram.org"
                      target="_blank"
                      rel="noreferrer noopener"
                      className={`group inline-flex cursor-pointer items-center gap-2 ${smallText} text-white/80 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember/60`}
                    >
                      <span className="size-1 rounded-full bg-white opacity-50 transition-opacity group-hover:opacity-100" />
                      Telegram
                    </a>
                  </div>
                </div>

                {/* Address cell (hidden on mobile) */}
                <div className="hidden flex-col gap-2 sm:flex">
                  <span className={`${smallText} text-white/40`}>Studio</span>
                  <address className={`${smallText} not-italic text-white/80`}>
                    23 Industrial Lane, Unit 5
                    <br />
                    London, UK, E2 8AA
                  </address>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right panel — STUDIO word */}
        <div className="relative flex min-h-[50vh] w-full flex-col justify-end overflow-hidden pb-8 pointer-events-auto lg:h-full lg:w-1/2 lg:pb-2">
          {/* Two concentric circles (decorative) */}
          <div className="pointer-events-none absolute inset-0 z-0 flex justify-center">
            <div className="relative flex aspect-square h-full flex-col items-center">
              <div className="absolute top-[-10vh] h-[40vh] w-[40vh] rounded-full border border-white/20 lg:top-[-25vh] lg:h-[60vh] lg:w-[60vh] lg:border-white/35" />
              <div className="absolute top-[30vh] h-[40vh] w-[40vh] rounded-full border border-white/20 lg:top-[18vh] lg:h-[60vh] lg:w-[60vh] lg:border-white/35" />
            </div>
          </div>

          {/* STUDIO wordmark */}
          <div className="relative z-10 mb-1 w-full px-6 md:px-[5%]">
            <h1
              className="font-[900] uppercase leading-[0.85] tracking-tighter text-white"
              style={{ fontSize: "clamp(3.5rem, 13vw, 11rem)" }}
            >
              Studio
            </h1>
          </div>
        </div>
      </div>

      {/* scroll hint */}
      <div className="pointer-events-none absolute bottom-4 left-1/2 z-20 hidden -translate-x-1/2 lg:flex">
        <span className={`${eyebrow} text-white/40`}>Scroll</span>
      </div>
    </section>
  )
}
