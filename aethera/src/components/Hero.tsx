import { ArrowDown } from "lucide-react"
import { HeroVideoBg } from "@/components/HeroVideoBg"

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-[#f6f4ef]"
    >
      {/* ===== PARALLAX DEPTH STACK (background -> foreground) ===== */}

      {/* Far layer: faint typographic ghost, drifts slowest */}
      <div
        aria-hidden
        className="animate-drift pointer-events-none absolute inset-x-0 top-[8%] z-0 flex justify-center"
      >
        <span className="select-none font-serif text-[28vw] leading-none text-black/[0.035]">
          eternal
        </span>
      </div>

      {/* Mid layer: soft amber light blooms */}
      <div
        aria-hidden
        className="animate-drift-rev pointer-events-none absolute -left-40 top-24 z-0 h-[34rem] w-[34rem] rounded-full opacity-50 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(184,116,58,0.28) 0%, rgba(184,116,58,0) 70%)",
        }}
      />

      {/* The cinematic video lives in the lower band (spec: top ~300px, inset bottom) */}
      <div
        className="absolute inset-x-0 bottom-0 z-0"
        style={{ top: 300 }}
      >
        <div className="relative h-full w-full">
          <HeroVideoBg />
          {/* gradient overlays blend the clip into the paper above + below */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#f6f4ef] via-transparent to-[#f6f4ef]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0807]/30 to-transparent" />
        </div>
      </div>

      {/* ===== FOREGROUND CONTENT (z-10) ===== */}
      <div
        className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-6 pb-40 text-center"
        style={{ paddingTop: "calc(8rem - 75px)" }}
      >
        {/* eyebrow */}
        <span className="animate-fade-rise mb-7 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/60 px-4 py-1.5 text-[0.7rem] uppercase tracking-[0.28em] text-[#6f6f6f] backdrop-blur">
          <span className="size-1.5 rounded-full bg-accent" />
          Creative Studio · Est. MMXVI
        </span>

        <h1
          className="animate-fade-rise max-w-7xl font-serif text-5xl font-normal text-[#0b0a08] sm:text-7xl md:text-8xl"
          style={{ lineHeight: 0.95, letterSpacing: "-2.46px" }}
        >
          Beyond <span className="italic text-[#6f6f6f]">silence,</span>
          <br className="hidden sm:block" /> we build{" "}
          <span className="italic text-[#6f6f6f]">the eternal.</span>
        </h1>

        <p className="animate-fade-rise-delay mt-8 max-w-2xl text-base leading-relaxed text-[#6f6f6f] sm:text-lg">
          Building platforms for brilliant minds, fearless makers, and
          thoughtful souls. Through the noise, we craft digital havens for deep
          work and pure flows.
        </p>

        <div className="animate-fade-rise-delay-2 mt-12 flex flex-col items-center gap-4 sm:flex-row">
          <button
            onClick={() =>
              document
                .getElementById("reach")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="cursor-pointer rounded-full bg-[#0b0a08] px-14 py-5 text-base text-white transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-[#f6f4ef]"
          >
            Begin Journey
          </button>
          <button
            onClick={() =>
              document
                .getElementById("studio")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="cursor-pointer rounded-full border border-black/15 bg-white/50 px-10 py-5 text-base text-[#0b0a08] backdrop-blur transition-colors hover:bg-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            View the Work
          </button>
        </div>
      </div>

      {/* scroll hint */}
      <button
        onClick={() =>
          document.getElementById("studio")?.scrollIntoView({ behavior: "smooth" })
        }
        aria-label="Scroll to next chapter"
        className="animate-fade-rise-delay-2 absolute bottom-8 left-1/2 z-10 -translate-x-1/2 cursor-pointer text-white/80 transition-colors hover:text-white"
      >
        <ArrowDown className="size-6 animate-bounce" />
      </button>
    </section>
  )
}
