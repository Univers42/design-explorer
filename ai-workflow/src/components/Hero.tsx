import { ArrowRight, Play, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { BoomerangVideoBg } from "@/components/BoomerangVideoBg"
import { Magnetic, Parallax } from "@/components/motion"

function go(href: string) {
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20"
    >
      {/* Layer 0: animated gradient base (always visible; video covers it once ready) */}
      <div
        className="absolute inset-0 grad-fill opacity-40"
        style={{ animationDuration: "12s" }}
        aria-hidden
      />

      {/* Layer 1: boomerang video, tinted */}
      <div className="absolute inset-0 opacity-45 mix-blend-screen">
        <BoomerangVideoBg src="/hero.mp4" />
      </div>

      {/* Layer 2: parallax aurora blobs (3 depth layers) */}
      <Parallax speed={0.18} className="absolute inset-0">
        <div className="blob blob-violet drift-a left-[-12%] top-[-10%] h-[44vw] w-[44vw]" />
      </Parallax>
      <Parallax speed={0.3} className="absolute inset-0">
        <div className="blob blob-cyan drift-b right-[-10%] top-[8%] h-[40vw] w-[40vw]" />
      </Parallax>
      <Parallax speed={0.12} className="absolute inset-0">
        <div className="blob blob-magenta drift-c left-[20%] bottom-[-18%] h-[38vw] w-[38vw]" />
      </Parallax>

      {/* Layer 3: drifting grid + vignette */}
      <div className="absolute inset-0 grid-fade" aria-hidden />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_30%,transparent,#07060d_92%)]"
        aria-hidden
      />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-5xl px-4 text-center">
        <div className="reveal is-in mx-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium backdrop-blur">
          <span className="relative flex size-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-lime" />
          </span>
          <span className="text-muted-foreground">
            <span className="text-lime">2,481</span> workflows running right now
          </span>
        </div>

        <h1
          className="font-display mt-7 text-balance text-[clamp(2.6rem,8vw,6rem)] font-bold leading-[0.95] tracking-tight"
          style={{ animation: "float 9s ease-in-out infinite" }}
        >
          <span className="block">Put your busywork</span>
          <span className="block text-gradient">in motion.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-pretty text-base text-muted-foreground sm:text-lg">
          Flowmotion turns the manual, repetitive work between your apps into
          self-driving workflows. Connect your stack, describe the outcome, and
          watch AI agents move work forward — automatically.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Magnetic strength={0.35}>
            <Button size="lg" onClick={() => go("#contact")}>
              <Sparkles className="size-4" />
              Start automating free
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Magnetic>
          <Button variant="outline" size="lg" onClick={() => go("#showcase")}>
            <Play className="size-4" />
            <span>Watch it run</span>
          </Button>
        </div>

        <p className="mt-5 text-xs text-muted-foreground/70">
          No credit card · Free forever plan · 320+ integrations
        </p>

        {/* Floating animated mock console */}
        <Parallax speed={-0.06} className="mt-14">
          <div className="reveal is-in mx-auto max-w-3xl">
            <FlowConsole />
          </div>
        </Parallax>
      </div>

      {/* Scroll cue */}
      <div className="absolute inset-x-0 bottom-6 z-10 flex justify-center">
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-white/20 p-1">
          <span className="h-2 w-1 rounded-full bg-white/60" style={{ animation: "float 1.6s ease-in-out infinite" }} />
        </div>
      </div>
    </section>
  )
}

/** A self-contained animated "workflow running" console — pure CSS/SVG motion. */
function FlowConsole() {
  const nodes = [
    { label: "Trigger: New lead", color: "var(--cyan)" },
    { label: "Agent: Enrich + score", color: "var(--violet)" },
    { label: "Action: Route to CRM", color: "var(--magenta)" },
  ]
  return (
    <div className="grad-border overflow-hidden rounded-3xl text-left shadow-[0_40px_120px_-40px_rgba(109,94,252,0.6)]">
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-5 py-3">
        <span className="size-3 rounded-full bg-magenta/80" />
        <span className="size-3 rounded-full bg-amber/80" />
        <span className="size-3 rounded-full bg-lime/80" />
        <span className="ml-3 font-display text-xs text-muted-foreground">
          flowmotion · lead-router.flow
        </span>
        <span className="ml-auto flex items-center gap-1.5 text-xs text-lime">
          <span className="size-1.5 animate-pulse rounded-full bg-lime" /> live
        </span>
      </div>
      <div className="grid gap-3 bg-card/60 p-5 sm:grid-cols-3">
        {nodes.map((n, i) => (
          <div
            key={n.label}
            className="lift rounded-2xl border border-white/10 bg-white/[0.03] p-4"
            style={{ animation: `float ${6 + i}s ease-in-out infinite`, animationDelay: `${i * 0.4}s` }}
          >
            <div className="flex items-center gap-2">
              <span
                className="size-2.5 rounded-full"
                style={{ background: n.color, boxShadow: `0 0 12px ${n.color}` }}
              />
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                node {i + 1}
              </span>
            </div>
            <p className="mt-2 text-sm font-medium">{n.label}</p>
            <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/10">
              <span className="block h-full w-1/2 grad-fill" />
            </div>
          </div>
        ))}
      </div>
      {/* animated connecting dashes */}
      <svg className="h-8 w-full" viewBox="0 0 600 20" preserveAspectRatio="none" aria-hidden>
        <line
          x1="20"
          y1="10"
          x2="580"
          y2="10"
          stroke="url(#g)"
          strokeWidth="2"
          strokeDasharray="6 12"
          style={{ animation: "ticker-dash 1s linear infinite" }}
        />
        <defs>
          <linearGradient id="g" x1="0" x2="1">
            <stop offset="0" stopColor="var(--cyan)" />
            <stop offset="0.5" stopColor="var(--violet)" />
            <stop offset="1" stopColor="var(--magenta)" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}
