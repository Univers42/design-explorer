import { FadeUp } from "./FadeUp"
import { CircuitBoard, Wifi, BatteryCharging } from "lucide-react"

export function Showcase() {
  return (
    <section id="system" className="relative overflow-hidden border-y border-neon-blue/20 bg-deep/40 py-24">
      <div className="crt-scanlines pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">
        {/* Copy */}
        <FadeUp>
          <div className="mb-3 flex items-center gap-3">
            <span className="h-px w-10 bg-neon-pink shadow-[0_0_8px_rgba(255,46,151,0.8)]" />
            <span className="hud-label !text-neon-pink">01 // The deck</span>
          </div>
          <h2 className="font-display text-3xl font-800 uppercase leading-tight text-ink sm:text-4xl">
            A machine that looks like
            <span className="chrome-text"> tomorrow</span> —
            and runs like it too.
          </h2>
          <p className="mt-5 max-w-md text-ink-dim">
            Brushed-chrome chassis. A glowing spectrum bezel. Inside, a photonic
            core that doesn't blink. NOVA//DRIVE is what happens when you build
            the 21st century the way the 1980s imagined it.
          </p>

          <ul className="mt-8 space-y-4">
            {[
              { icon: CircuitBoard, t: "Photonic lattice core", d: "12.8 THz of silent, light-driven compute." },
              { icon: BatteryCharging, t: "Cold-fusion cell", d: "Two weeks of overdrive on a single charge." },
              { icon: Wifi, t: "Orbit mesh radio", d: "Every unit on the grid, one shared mind." },
            ].map((r) => (
              <li key={r.t} className="flex items-start gap-4">
                <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-sm border border-neon-cyan/50 bg-neon-cyan/10 text-neon-cyan shadow-[0_0_14px_rgba(21,240,255,0.4)]">
                  <r.icon className="h-5 w-5" strokeWidth={1.6} />
                </span>
                <div>
                  <div className="font-mono text-sm font-600 uppercase tracking-wider text-ink">{r.t}</div>
                  <div className="text-sm text-ink-dim">{r.d}</div>
                </div>
              </li>
            ))}
          </ul>
        </FadeUp>

        {/* Visual: pure CSS/SVG retro-future device */}
        <FadeUp delay={0.12}>
          <div className="relative">
            <div className="float-y neon-panel neon-panel--pink relative aspect-square overflow-hidden rounded-md p-8">
              {/* grid backdrop */}
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(21,240,255,0.25) 1px,transparent 1px),linear-gradient(90deg,rgba(255,46,151,0.2) 1px,transparent 1px)",
                  backgroundSize: "28px 28px",
                }}
              />
              {/* device */}
              <div className="relative grid h-full place-items-center">
                <svg viewBox="0 0 240 240" className="h-full w-full max-w-xs drop-shadow-[0_0_30px_rgba(139,59,255,0.6)]">
                  <defs>
                    <linearGradient id="chrome" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#eaf2ff" />
                      <stop offset="45%" stopColor="#8fb6ff" />
                      <stop offset="55%" stopColor="#4a6bd0" />
                      <stop offset="100%" stopColor="#cfe0ff" />
                    </linearGradient>
                    <linearGradient id="screen" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#15f0ff" />
                      <stop offset="100%" stopColor="#ff2e97" />
                    </linearGradient>
                  </defs>
                  <rect x="38" y="30" width="164" height="180" rx="14" fill="url(#chrome)" stroke="#15f0ff" strokeWidth="2" />
                  <rect x="56" y="48" width="128" height="92" rx="6" fill="#0a0612" />
                  <rect x="56" y="48" width="128" height="92" rx="6" fill="url(#screen)" opacity="0.35" />
                  {/* waveform */}
                  <polyline
                    points="62,118 78,96 92,124 108,80 124,112 140,90 156,120 178,98"
                    fill="none"
                    stroke="#15f0ff"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {/* control buttons */}
                  <circle cx="72" cy="172" r="9" fill="#ff2e97" />
                  <circle cx="100" cy="172" r="9" fill="#15f0ff" />
                  <rect x="120" y="164" width="62" height="16" rx="8" fill="#0a0612" stroke="#8b3bff" strokeWidth="2" />
                </svg>
              </div>
              {/* floating tag */}
              <div className="absolute right-4 top-4 rounded-sm border border-neon-cyan/50 bg-void/70 px-3 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-neon-cyan">
                MODEL&nbsp;ND-9X
              </div>
            </div>
            {/* glow base */}
            <div
              className="absolute -bottom-6 left-1/2 h-12 w-3/4 -translate-x-1/2 rounded-full blur-2xl"
              style={{ background: "radial-gradient(ellipse,rgba(255,46,151,0.5),transparent 70%)" }}
            />
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
