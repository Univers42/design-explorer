import { Sparkle, ArrowUpRight } from "lucide-react"
import { VideoBg } from "./VideoBg"
import { FadeUp } from "./FadeUp"
import { TIMELINE, SOFTWARE_ROW_1, SOFTWARE_ROW_2 } from "@/data"

function Label({ children, justify = "center" }: { children: string; justify?: "center" | "start" }) {
  return (
    <div
      className={`flex items-center gap-2 ${justify === "start" ? "justify-start" : "justify-center"}`}
    >
      <Sparkle className="h-3 w-3 text-cyan" strokeWidth={1.5} />
      <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-cyan glow-cyan">
        {children}
      </span>
      <Sparkle className="h-3 w-3 text-cyan" strokeWidth={1.5} />
    </div>
  )
}

function SoftwareRow({
  icons,
  direction,
}: {
  icons: typeof SOFTWARE_ROW_1
  direction: "l" | "r"
}) {
  const doubled = [...icons, ...icons]
  return (
    <div className="edge-fade overflow-hidden">
      <div
        className={`flex w-max gap-3 ${direction === "l" ? "animate-marquee-l" : "animate-marquee-r"}`}
      >
        {doubled.map((Icon, i) => (
          <div
            key={i}
            className="flex h-14 w-14 shrink-0 items-center justify-center border border-cyan/20 bg-void/60 chamfer-sm text-cyan/80 transition-colors hover:border-cyan hover:text-cyan md:h-16 md:w-16"
          >
            <Icon className="h-6 w-6" strokeWidth={1.5} />
          </div>
        ))}
      </div>
    </div>
  )
}

export function BentoGrid() {
  return (
    <section id="profile" className="relative px-4 py-16 sm:px-6 md:px-10 lg:px-14 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <FadeUp>
          <Label justify="start">// CORE_PROFILE</Label>
        </FadeUp>

        <div className="mt-6 grid auto-rows-fr gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
          {/* COL 1 — BACKGROUND / timeline over video */}
          <FadeUp className="md:row-span-2">
            <div className="hud scanlines relative flex h-full min-h-[420px] flex-col justify-between overflow-hidden border border-line bg-void p-5 chamfer">
              <VideoBg src="/bg-grid.mp4" tint="cyan" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void via-void/40 to-void/30" />
              <div className="relative">
                <Label>BACKGROUND</Label>
              </div>
              <div className="relative">
                <div className="space-y-3 font-mono">
                  {TIMELINE.map((t) => (
                    <div
                      key={t.years}
                      className="grid grid-cols-[auto_auto_1fr_auto] items-center gap-2 border-t border-line/60 pt-3 text-[12px]"
                    >
                      <span className="text-cyan glow-cyan">{t.years}</span>
                      <Sparkle className="h-3 w-3 text-ink-faint" strokeWidth={1.5} />
                      <span className="text-ink">{t.role}</span>
                      <span className="text-right text-ink-dim">{t.org}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FadeUp>

          {/* COL 2 TOP — CLIENT VOICE */}
          <FadeUp delay={0.05}>
            <div className="noise-overlay hud relative h-full overflow-hidden border border-magenta/25 bg-[#150a18] p-5 chamfer md:p-6 box-glow-magenta">
              <Label justify="start">CLIENT VOICE</Label>
              <p className="relative mt-4 font-mono text-[13px] leading-[1.65] text-ink/85 sm:text-[13.5px]">
                &ldquo;Max reshaped our image with a degree of finesse and vision
                that surpassed what we&apos;d hoped for. The process felt graceful,
                and the outcomes speak for themselves.&rdquo;
              </p>
              <p className="relative mt-4 font-mono text-[12px] tracking-wide text-ink-dim">
                <span className="font-bold text-magenta glow-magenta">Elena Brooks</span>
                {" — "}Creative Director @ Halcyon
              </p>
            </div>
          </FadeUp>

          {/* COL 3 TOP — DAILY SOFTWARE marquee */}
          <FadeUp delay={0.1}>
            <div className="hud scanlines relative flex h-full min-h-[200px] flex-col justify-between gap-4 overflow-hidden border border-line bg-panel p-5 chamfer">
              <Label>DAILY SOFTWARE</Label>
              <div className="space-y-3">
                <SoftwareRow icons={SOFTWARE_ROW_1} direction="l" />
                <SoftwareRow icons={SOFTWARE_ROW_2} direction="r" />
              </div>
            </div>
          </FadeUp>

          {/* COL 2 BOTTOM — 10M+ over video */}
          <FadeUp delay={0.05}>
            <div className="hud scanlines relative flex h-full min-h-[200px] flex-col items-center justify-center overflow-hidden border border-line bg-void p-5 chamfer">
              <VideoBg src="/bg-raised.mp4" tint="violet" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void via-void/50 to-void/40" />
              <span className="relative font-display text-5xl font-light tracking-tight text-cyan glow-cyan drop-shadow sm:text-6xl md:text-7xl lg:text-[88px]">
                10M+
              </span>
              <span className="relative mt-1 font-mono text-[12px] tracking-[0.16em] text-ink/85">
                RAISED FOR STARTUPS
              </span>
            </div>
          </FadeUp>

          {/* COL 3 BOTTOM — REACH ME */}
          <FadeUp delay={0.1}>
            <div className="noise-overlay hud relative h-full overflow-hidden border border-lime/25 bg-[#0c130a] p-5 chamfer md:p-6">
              <div className="flex items-start justify-between">
                <Label justify="start">REACH ME</Label>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault()
                    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
                  }}
                  aria-label="Go to contact"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center border border-lime/40 chamfer-sm text-lime transition-all hover:bg-lime hover:text-[#04111a]"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
              <div className="relative mt-4 space-y-2 font-mono text-[13px]">
                <a
                  href="mailto:hi@maxreed.com"
                  className="link-cyber block w-fit text-ink transition-colors hover:text-lime"
                >
                  hi@maxreed.com
                </a>
                <a
                  href="tel:+442078163"
                  className="link-cyber block w-fit text-ink-dim transition-colors hover:text-lime"
                >
                  +44 207 81 63
                </a>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
