import { ArrowRight, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FadeUp } from "@/components/FadeUp"

function go(href: string) {
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
}

/** Self-contained RGB-split visual: triple-channel radar rings + scanning shield. */
function AberrationVisual() {
  return (
    <div className="pointer-events-none absolute inset-0">
      {/* radial glow base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 70% 20%, rgba(4,236,7,0.12), transparent 55%), radial-gradient(90% 70% at 85% 80%, rgba(0,240,255,0.08), transparent 60%)",
        }}
      />
      {/* Three offset copies of the same SVG = chromatic split */}
      <div className="absolute right-[-6%] top-1/2 hidden -translate-y-1/2 sm:block md:right-[2%]">
        <div className="relative size-[60vmin] max-h-[640px] max-w-[640px]">
          <RadarSVG className="absolute inset-0 text-rgb-red opacity-70 mix-blend-screen translate-x-[-5px] animate-flicker" />
          <RadarSVG className="absolute inset-0 text-rgb-cyan opacity-70 mix-blend-screen translate-x-[5px]" />
          <RadarSVG className="absolute inset-0 text-primary opacity-90" />
        </div>
      </div>
    </div>
  )
}

function RadarSVG({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="0.8">
        <circle cx="100" cy="100" r="92" opacity="0.25" />
        <circle cx="100" cy="100" r="68" opacity="0.4" />
        <circle cx="100" cy="100" r="44" opacity="0.6" />
        <circle cx="100" cy="100" r="20" opacity="0.9" />
        <line x1="100" y1="4" x2="100" y2="196" opacity="0.2" />
        <line x1="4" y1="100" x2="196" y2="100" opacity="0.2" />
      </g>
      {/* rotating sweep */}
      <g style={{ transformOrigin: "100px 100px" }} className="origin-center">
        <path
          d="M100 100 L100 12 A88 88 0 0 1 168 56 Z"
          fill="currentColor"
          opacity="0.12"
        >
          <animateTransform
            attributeName="transform"
            type="rotate"
            from="0 100 100"
            to="360 100 100"
            dur="6s"
            repeatCount="indefinite"
          />
        </path>
      </g>
      {/* shield mark */}
      <path
        d="M100 60 L132 72 V104 C132 124 118 136 100 144 C82 136 68 124 68 104 V72 Z"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
      />
      <path
        d="M88 102 L97 112 L116 90"
        stroke="currentColor"
        strokeWidth="2.2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function Hero() {
  return (
    <section
      id="top"
      className="scanlines noise crt-roll relative flex min-h-screen items-end overflow-hidden bg-hero-bg grid-bg"
    >
      <AberrationVisual />

      {/* dark overlay */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-black/40" />
      {/* bottom gradient to seat content */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-2/3 bg-gradient-to-t from-background via-background/70 to-transparent" />

      <div className="relative z-10 w-full max-w-2xl px-6 pb-14 pt-32 md:px-16 md:pb-20">
        <FadeUp delay={0.1}>
          <span className="inline-flex items-center gap-2 border border-primary/40 bg-primary/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.25em] text-primary">
            <span className="size-1.5 animate-pulse bg-primary" />
            Live // Autonomous Defense Grid
          </span>
        </FadeUp>

        <FadeUp delay={0.2}>
          <h1 className="mt-5 mb-3 text-[clamp(3rem,9vw,6.5rem)] font-bold uppercase leading-[0.95] tracking-[-0.05em] text-foreground md:mb-4">
            <span className="glitch block rgb-split-lg" data-text="SENTINEL">
              SENTINEL
            </span>
            <span className="glitch block text-primary" data-text="AI">
              AI
            </span>
          </h1>
        </FadeUp>

        <FadeUp delay={0.4}>
          <p className="mb-3 text-[clamp(1.125rem,2.6vw,1.9rem)] font-light text-foreground/80 md:mb-6">
            We implement security{" "}
            <span className="rgb-split font-normal text-foreground">
              correctly.
            </span>
          </p>
        </FadeUp>

        <FadeUp delay={0.55}>
          <p className="max-w-lg font-mono text-sm leading-relaxed text-muted-foreground">
            Enterprise security systems built in days. AI-powered surveillance,
            zero-trust access and 24/7 autonomous response — deployed at the
            edge, watching every frame.
          </p>
        </FadeUp>

        <FadeUp delay={0.7}>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button
              onClick={() => go("#contact")}
              size="lg"
              className="group cursor-pointer rounded-md bg-primary px-7 font-mono text-xs uppercase tracking-widest text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-[0_0_30px_-4px_var(--primary)] active:scale-[0.97]"
            >
              Get a Quote
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <button
              onClick={() => go("#platform")}
              className="group flex cursor-pointer items-center gap-2 font-mono text-xs uppercase tracking-widest text-foreground/80 transition-colors hover:text-primary"
            >
              <span className="grid size-9 place-items-center rounded-full border border-border transition-colors group-hover:border-primary">
                <Play className="size-3.5 fill-current" />
              </span>
              Watch the grid
            </button>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
