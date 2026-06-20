import { Activity, Radio } from "lucide-react"
import { TELEMETRY } from "@/data"

export function Telemetry() {
  return (
    <section id="telemetry" className="relative overflow-hidden py-24 sm:py-32">
      {/* ambient cinematic glow */}
      <div className="blob animate-blob-slow left-1/2 top-0 h-[30rem] w-[30rem] -translate-x-1/2 bg-accent/20" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2">
        <div className="reveal">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-accent">
            Live Telemetry
          </span>
          <h2 className="mt-4 text-balance text-4xl font-semibold tracking-tight text-cinema sm:text-5xl">
            A console worthy of the void
          </h2>
          <p className="mt-4 max-w-lg text-pretty text-lg text-muted-foreground">
            Deep-black dashboards, indigo glow and sub-second refresh. Read your
            spacecraft like it's parked in the room next door.
          </p>

          <ul className="mt-8 space-y-3">
            {[
              "Streaming attitude, power and thermal channels",
              "Conjunction alerts with one-tap avoidance burns",
              "Replay any pass, frame by frame, in 4K",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3 text-foreground/85">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-accent/15 text-accent ring-1 ring-inset ring-accent/30">
                  <Activity className="size-3.5" />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Cinematic telemetry card */}
        <div className="reveal glass rounded-3xl p-1.5">
          <div className="rounded-[1.4rem] bg-[radial-gradient(120%_100%_at_50%_0%,#12132a_0%,#08080f_70%)] p-6">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div className="flex items-center gap-2 text-sm font-medium text-foreground/90">
                <span className="relative flex size-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
                  <span className="relative inline-flex size-2.5 rounded-full bg-emerald-400" />
                </span>
                ORBITER-07 · NOMINAL
              </div>
              <Radio className="size-4 text-muted-foreground" />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              {TELEMETRY.map((t) => (
                <div
                  key={t.label}
                  className="rounded-2xl border border-border bg-white/[0.02] p-4"
                >
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">
                    {t.label}
                  </div>
                  <div className="mt-1.5 font-mono text-2xl font-semibold tracking-tight text-foreground">
                    {t.value}
                  </div>
                  <div className="mt-1 text-xs text-accent-3">{t.trend}</div>
                </div>
              ))}
            </div>

            {/* faux signal waveform */}
            <div className="mt-5 flex h-16 items-end gap-1 rounded-2xl border border-border bg-white/[0.02] p-3">
              {WAVE.map((h, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-sm bg-gradient-to-t from-accent/40 to-accent-3/80"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const WAVE = [
  30, 55, 42, 70, 48, 88, 60, 35, 52, 74, 40, 62, 95, 50, 38, 68, 44, 80, 56,
  33, 72, 49, 64, 90, 41,
]
