import { useEffect, useMemo, useRef, useState } from "react"
import { motion } from "motion/react"
import { Sparkles, Cpu, Target, Crosshair, Activity, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Corners, Eyebrow, Readout } from "@/components/HudBits"
import { cn } from "@/lib/utils"

const PRESETS = [
  "neon megacity at dusk, volumetric fog, 85mm",
  "bioluminescent deep-sea leviathan, cinematic",
  "orbital station interior, brushed titanium",
  "ancient forest spirit, painterly, golden hour",
]

/* A deterministic latent-grid swatch field used as the "render preview" */
function LatentGrid({ seed, rendering }: { seed: number; rendering: boolean }) {
  const cells = useMemo(() => {
    const out: { h: number; s: number; l: number }[] = []
    let x = seed * 9301 + 49297
    const rnd = () => {
      x = (x * 9301 + 49297) % 233280
      return x / 233280
    }
    for (let i = 0; i < 64; i++) {
      out.push({
        h: 180 + rnd() * 80,
        s: 55 + rnd() * 35,
        l: 22 + rnd() * 45,
      })
    }
    return out
  }, [seed])

  return (
    <div className="relative aspect-square w-full overflow-hidden">
      <div className="grid h-full w-full grid-cols-8 grid-rows-8">
        {cells.map((c, i) => (
          <motion.div
            key={`${seed}-${i}`}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: (i % 16) * 0.012, duration: 0.4 }}
            style={{ backgroundColor: `hsl(${c.h} ${c.s}% ${c.l}%)` }}
          />
        ))}
      </div>
      {/* mesh + vignette overlays */}
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-50" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(3,6,10,0.85))]" />
      {/* reticle */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <Crosshair className="h-16 w-16 text-cyan/40" strokeWidth={0.75} />
      </div>
      {/* scanning sweep when rendering */}
      {rendering && (
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1/3 animate-scan bg-gradient-to-b from-cyan/0 via-cyan/30 to-cyan/0" />
      )}
      {/* corner readouts */}
      <div className="pointer-events-none absolute left-2 top-2 font-mono text-[0.6rem] tracking-widest text-cyan/70">
        SEED·{String(seed).padStart(6, "0")}
      </div>
      <div className="pointer-events-none absolute bottom-2 right-2 font-mono text-[0.6rem] tracking-widest text-cyan/70">
        1024×1024
      </div>
    </div>
  )
}

export function Hero() {
  const [prompt, setPrompt] = useState(PRESETS[0])
  const [seed, setSeed] = useState(481207)
  const [steps, setSteps] = useState(34)
  const [guidance, setGuidance] = useState(7.5)
  const [rendering, setRendering] = useState(false)
  const [progress, setProgress] = useState(100)
  const timer = useRef<number | null>(null)

  const render = () => {
    setRendering(true)
    setProgress(0)
    setSeed(Math.floor(100000 + Math.random() * 899999))
    if (timer.current) window.clearInterval(timer.current)
    timer.current = window.setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          if (timer.current) window.clearInterval(timer.current)
          setRendering(false)
          return 100
        }
        return Math.min(100, p + 7 + Math.random() * 9)
      })
    }, 90)
  }

  useEffect(() => () => {
    if (timer.current) window.clearInterval(timer.current)
  }, [])

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-20 sm:pt-32">
      {/* ambient holographic glows */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-holo/20 blur-[120px]" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-72 w-72 rounded-full bg-alert/10 blur-[100px]" />

      {/* rotating reticle backdrop */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-0 hidden -translate-x-1/2 -translate-y-1/2 opacity-[0.07] lg:block">
        <svg width="760" height="760" viewBox="0 0 760 760" className="animate-spin-rev">
          <circle cx="380" cy="380" r="370" fill="none" stroke="#00e5ff" strokeWidth="1" strokeDasharray="2 8" />
          <circle cx="380" cy="380" r="300" fill="none" stroke="#00e5ff" strokeWidth="1" />
          <circle cx="380" cy="380" r="220" fill="none" stroke="#00e5ff" strokeWidth="1" strokeDasharray="40 14" />
          <line x1="0" y1="380" x2="760" y2="380" stroke="#00e5ff" strokeWidth="0.6" />
          <line x1="380" y1="0" x2="380" y2="760" stroke="#00e5ff" strokeWidth="0.6" />
        </svg>
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr]">
        {/* LEFT: copy + console */}
        <div>
          <Eyebrow marker="alert">NEURAL SYNTHESIS · ONLINE</Eyebrow>
          <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-ink sm:text-6xl">
            Render any image
            <br />
            <span className="text-cyan text-glow">from a single prompt.</span>
          </h1>
          <p className="mt-5 max-w-xl font-mono text-sm leading-relaxed text-muted">
            NOVA//FORGE is a heads-up generative console. Type a prompt, steer
            the latent grid, and ship production-grade frames in seconds — every
            parameter exposed, every render traceable.
          </p>

          {/* console panel */}
          <div className="hud-panel chamfer scanlines relative mt-8 p-5">
            <Corners />
            <div className="mb-3 flex items-center justify-between font-mono text-[0.65rem] uppercase tracking-[0.22em] text-faint">
              <span className="flex items-center gap-2 text-cyan">
                <Sparkles className="h-3.5 w-3.5" /> PROMPT INPUT
              </span>
              <span>MODEL · FORGE-XL v3</span>
            </div>

            <label htmlFor="hero-prompt" className="sr-only">Prompt</label>
            <div className="flex items-center gap-2 border border-cyan/25 bg-void/60 px-3">
              <ChevronRight className="h-4 w-4 shrink-0 text-cyan" />
              <input
                id="hero-prompt"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && render()}
                className="h-12 w-full bg-transparent font-mono text-sm text-ink outline-none placeholder:text-faint"
                placeholder="describe the frame to synthesize…"
              />
            </div>

            {/* preset chips */}
            <div className="mt-3 flex flex-wrap gap-2">
              {PRESETS.map((p) => (
                <button
                  key={p}
                  onClick={() => setPrompt(p)}
                  className={cn(
                    "chamfer-sm cursor-pointer border px-2.5 py-1 font-mono text-[0.65rem] tracking-wide transition-colors",
                    prompt === p
                      ? "border-cyan/60 bg-cyan/12 text-cyan"
                      : "border-faint/40 text-muted hover:border-cyan/40 hover:text-cyan"
                  )}
                >
                  {p.length > 28 ? p.slice(0, 28) + "…" : p}
                </button>
              ))}
            </div>

            {/* sliders */}
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <SliderRow
                icon={<Cpu className="h-3.5 w-3.5" />}
                label="STEPS"
                value={steps}
                display={String(steps)}
                min={10}
                max={60}
                onChange={setSteps}
              />
              <SliderRow
                icon={<Target className="h-3.5 w-3.5" />}
                label="GUIDANCE"
                value={guidance}
                display={guidance.toFixed(1)}
                min={1}
                max={15}
                step={0.5}
                onChange={setGuidance}
              />
            </div>

            <div className="mt-4 flex items-center gap-3">
              <Button onClick={render} disabled={rendering} className="flex-1">
                {rendering ? "Synthesizing…" : "Generate ⏎"}
              </Button>
              <Button variant="outline" onClick={() => setSeed(Math.floor(100000 + Math.random() * 899999))}>
                Reseed
              </Button>
            </div>

            {/* progress bar */}
            <div className="mt-4">
              <div className="mb-1 flex justify-between font-mono text-[0.6rem] tracking-widest text-faint">
                <span>RENDER BUFFER</span>
                <span className="text-cyan">{Math.round(progress)}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden bg-cyan/10">
                <motion.div
                  className="h-full bg-cyan shadow-[0_0_10px_#00e5ff]"
                  animate={{ width: `${progress}%` }}
                  transition={{ ease: "linear", duration: 0.1 }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: render viewport + telemetry */}
        <div className="relative">
          <div className="hud-panel chamfer scanlines relative p-3 box-glow">
            <Corners />
            <div className="mb-2 flex items-center justify-between px-1 font-mono text-[0.65rem] uppercase tracking-[0.22em]">
              <span className="flex items-center gap-2 text-cyan">
                <Activity className="h-3.5 w-3.5 animate-pulse" /> RENDER VIEWPORT
              </span>
              <span className={cn(rendering ? "text-amber text-glow-red" : "text-lime")}>
                {rendering ? "● BUSY" : "● READY"}
              </span>
            </div>
            <div className="chamfer-sm overflow-hidden border border-cyan/25">
              <LatentGrid seed={seed} rendering={rendering} />
            </div>

            {/* telemetry strip */}
            <div className="mt-3 grid grid-cols-1 gap-x-4 px-1 sm:grid-cols-2">
              <Readout label="MODEL" value="FORGE-XL" />
              <Readout label="SAMPLER" value="DPM++ 2M" />
              <Readout label="STEPS" value={String(steps)} accent="lime" />
              <Readout label="CFG" value={guidance.toFixed(1)} accent="amber" />
              <Readout label="LATENCY" value={rendering ? "—" : "2.4s"} />
              <Readout label="VRAM" value="38.2 GB" accent="cyan" />
            </div>
          </div>

          {/* floating mini-stat */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="hud-panel chamfer-sm absolute -bottom-5 -left-4 hidden items-center gap-3 px-4 py-2.5 sm:flex"
          >
            <span className="grid h-8 w-8 place-items-center border border-lime/40 text-lime">
              <Activity className="h-4 w-4" />
            </span>
            <div className="font-mono text-[0.65rem] leading-tight">
              <div className="text-faint tracking-widest">UPTIME</div>
              <div className="text-lime text-glow">99.98%</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function SliderRow({
  icon,
  label,
  value,
  display,
  min,
  max,
  step = 1,
  onChange,
}: {
  icon: React.ReactNode
  label: string
  value: number
  display: string
  min: number
  max: number
  step?: number
  onChange: (n: number) => void
}) {
  return (
    <div className="border border-cyan/15 bg-void/40 px-3 py-2">
      <div className="mb-1.5 flex items-center justify-between font-mono text-[0.6rem] tracking-widest">
        <span className="flex items-center gap-1.5 text-faint">
          {icon}
          {label}
        </span>
        <span className="text-cyan tabular-nums">{display}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="hud-range w-full cursor-pointer"
        aria-label={label}
      />
    </div>
  )
}
