import { useEffect, useRef, useState } from "react"
import {
  Star,
  BarChart3,
  BookOpen,
  Users,
  Rocket,
  Check,
  ArrowRight,
  Sparkles,
} from "lucide-react"
import { RippleButton } from "@/components/RippleButton"
import { cn } from "@/lib/utils"

type TabId = "analyse" | "train" | "testing" | "deploy"

const TABS: { id: TabId; label: string; icon: typeof BarChart3 }[] = [
  { id: "analyse", label: "Analyse", icon: BarChart3 },
  { id: "train", label: "Train", icon: BookOpen },
  { id: "testing", label: "Testing", icon: Users },
  { id: "deploy", label: "Deploy", icon: Rocket },
]

export function Hero() {
  const [tab, setTab] = useState<TabId>("analyse")
  const [paused, setPaused] = useState(false)
  const [videoReady, setVideoReady] = useState(false)
  const videoRef = useRef<HTMLVideoElement | null>(null)

  // Auto-cycle tabs every 4s (spec) — micro-interaction that demos itself.
  useEffect(() => {
    if (paused) return
    const id = setInterval(() => {
      setTab((cur) => {
        const i = TABS.findIndex((t) => t.id === cur)
        return TABS[(i + 1) % TABS.length].id
      })
    }, 4000)
    return () => clearInterval(id)
  }, [paused])

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const onPlaying = () => setVideoReady(true)
    v.addEventListener("playing", onPlaying)
    v.play().catch(() => {})
    return () => v.removeEventListener("playing", onPlaying)
  }, [])

  return (
    <section id="top" className="relative overflow-hidden px-6 pt-28 pb-24 md:pt-32">
      {/* ambient dotted grid + soft glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.45]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #d4d4d8 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          maskImage:
            "radial-gradient(ellipse 70% 55% at 50% 30%, #000 40%, transparent 75%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-ai/10 blur-[120px]"
      />

      <div className="mx-auto max-w-7xl text-center">
        {/* Reviews badge */}
        <div
          className="animate-fade-in-up magnetic mb-8 inline-flex cursor-default items-center gap-2 rounded-full border border-border bg-white px-3 py-1.5"
          style={{ animationDelay: "0.15s" }}
        >
          <span className="grid size-6 place-items-center rounded-md border border-border">
            <Star className="size-3.5 fill-amber text-amber" />
          </span>
          <span className="text-sm font-medium">
            4.9 rating from{" "}
            <span className="font-semibold">18.3K+</span> users
          </span>
        </div>

        {/* Heading */}
        <h1
          className="animate-fade-in-up mx-auto max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl lg:text-[80px]"
          style={{ animationDelay: "0.25s" }}
        >
          Work Smarter. Move Faster.
          <br />
          <span className="bg-gradient-to-r from-zinc-900 via-ai to-fuchsia-500 bg-clip-text text-transparent">
            AI Powers You Up.
          </span>
        </h1>

        <p
          className="animate-fade-in-up mx-auto mt-6 max-w-2xl text-lg text-zinc-600 md:text-xl"
          style={{ animationDelay: "0.35s" }}
        >
          Intelligent automation syncs with the tools you love to streamline
          tasks, boost output, and save time.
        </p>

        <div
          className="animate-fade-in-up mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          style={{ animationDelay: "0.45s" }}
        >
          <RippleButton
            onClick={() =>
              document
                .querySelector("#contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            <Sparkles className="size-4" />
            Begin Free Trial
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </RippleButton>
          <span className="font-mono-label text-[11px] text-zinc-400">
            No card · 14-day trial
          </span>
        </div>

        {/* Tab bar */}
        <div
          className="animate-fade-in-up mt-14"
          style={{ animationDelay: "0.55s" }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="mx-auto inline-flex flex-wrap items-center justify-center gap-1 rounded-2xl border border-border bg-zinc-100/80 p-1.5 backdrop-blur">
            {TABS.map((t, i) => {
              const active = tab === t.id
              const Icon = t.icon
              return (
                <div key={t.id} className="flex items-center">
                  <button
                    onClick={() => {
                      setTab(t.id)
                      setPaused(true)
                    }}
                    aria-pressed={active}
                    className={cn(
                      "press relative flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium",
                      active
                        ? "bg-white text-foreground shadow-[0_2px_10px_-3px_rgba(0,0,0,0.18)]"
                        : "text-zinc-500 hover:text-foreground"
                    )}
                  >
                    <Icon
                      className={cn(
                        "size-4 transition-colors",
                        active && "text-ai"
                      )}
                    />
                    {t.label}
                    {active && !paused && (
                      <span className="absolute -bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-ai" />
                    )}
                  </button>
                  {i < TABS.length - 1 && (
                    <span className="mx-0.5 hidden h-5 w-px bg-zinc-300 sm:block" />
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Video + overlay */}
        <div
          className="animate-fade-in-up relative mx-auto mt-8 h-[420px] max-w-5xl overflow-hidden rounded-3xl border border-border shadow-[0_30px_80px_-40px_rgba(0,0,0,0.45)] md:h-[520px]"
          style={{ animationDelay: "0.65s" }}
        >
          <div
            className={cn(
              "grad-fallback absolute inset-0 transition-opacity duration-500",
              videoReady ? "opacity-0" : "opacity-100"
            )}
          />
          <video
            ref={videoRef}
            src="/hero.mp4"
            autoPlay
            loop
            muted
            playsInline
            className={cn(
              "h-full w-full object-cover transition-opacity duration-700",
              videoReady ? "opacity-100" : "opacity-0"
            )}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/30 via-transparent to-transparent" />

          <Overlay tab={tab} />
        </div>
      </div>
    </section>
  )
}

/* ---- Tab-specific overlay cards, each with a tactile micro-interaction ---- */
function Overlay({ tab }: { tab: TabId }) {
  return (
    <div
      key={tab}
      className="animate-fade-in-overlay absolute inset-0 flex items-end justify-start p-5 md:items-center md:p-10"
    >
      <div className="animate-slide-up-overlay w-full max-w-sm rounded-2xl border border-white/60 bg-white/90 p-5 text-left shadow-2xl backdrop-blur-xl">
        {tab === "analyse" && (
          <Card
            title="Set Up Your AI Workspace"
            tone="ai"
            pct={25}
            label="Step 1 of 4"
          >
            <Steps
              items={[
                { t: "Connect data sources", done: true },
                { t: "Pick a model", done: false },
                { t: "Set automation rules", done: false },
                { t: "Invite teammates", done: false },
              ]}
            />
          </Card>
        )}
        {tab === "train" && (
          <Card
            title="AI Model Training"
            tone="amber"
            pct={67}
            label="Epoch 8 / 12"
          >
            <div className="grid grid-cols-2 gap-2">
              {[
                ["Accuracy", "97.4%"],
                ["Loss", "0.031"],
                ["Throughput", "1.2k/s"],
                ["GPU", "84%"],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="rounded-lg border border-border bg-white px-3 py-2"
                >
                  <div className="font-mono-label text-[10px] text-zinc-400">
                    {k}
                  </div>
                  <div className="text-sm font-semibold">{v}</div>
                </div>
              ))}
            </div>
          </Card>
        )}
        {tab === "testing" && (
          <Card
            title="Test Suite Results"
            tone="success"
            pct={100}
            label="127 / 127 passed"
          >
            <div className="flex items-center gap-3 rounded-xl bg-success/10 px-4 py-3">
              <span className="grid size-8 place-items-center rounded-full bg-success text-white">
                <Check className="size-4" />
              </span>
              <div>
                <div className="text-sm font-semibold text-success">
                  All tests green
                </div>
                <div className="text-xs text-zinc-500">
                  Completed in 4.2s · 0 flaky
                </div>
              </div>
            </div>
          </Card>
        )}
        {tab === "deploy" && (
          <Card
            title="Deploy to Production"
            tone="ai"
            pct={90}
            label="Pre-flight checks"
          >
            <Steps
              items={[
                { t: "Build artifact", done: true },
                { t: "Security scan", done: true },
                { t: "Canary rollout", done: true },
                { t: "Promote 100%", done: false },
              ]}
            />
            <button className="press mt-3 w-full cursor-pointer rounded-xl bg-ai py-2.5 text-sm font-semibold text-white hover:bg-indigo-600">
              Deploy Now
            </button>
          </Card>
        )}
      </div>
    </div>
  )
}

function Card({
  title,
  label,
  pct,
  tone,
  children,
}: {
  title: string
  label: string
  pct: number
  tone: "ai" | "amber" | "success"
  children: React.ReactNode
}) {
  const bar =
    tone === "ai" ? "bg-ai" : tone === "amber" ? "bg-amber" : "bg-success"
  return (
    <div>
      <div className="mb-1 flex items-center justify-between">
        <h3 className="text-sm font-semibold">{title}</h3>
        <span className="font-mono-label text-[10px] text-zinc-400">
          {label}
        </span>
      </div>
      <div className="mb-3 h-1.5 overflow-hidden rounded-full bg-zinc-200">
        <div
          className={cn("progress-fill h-full rounded-full", bar)}
          style={{ width: `${pct}%` }}
        />
      </div>
      {children}
    </div>
  )
}

function Steps({ items }: { items: { t: string; done: boolean }[] }) {
  return (
    <ul className="space-y-1.5">
      {items.map((s) => (
        <li key={s.t} className="flex items-center gap-2.5 text-sm">
          <span
            className={cn(
              "grid size-5 place-items-center rounded-full border transition-colors",
              s.done
                ? "border-success bg-success text-white"
                : "border-zinc-300 text-transparent"
            )}
          >
            {s.done ? (
              <svg viewBox="0 0 24 24" className="size-3" fill="none">
                <path
                  d="M5 12l4 4L19 7"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="check-draw"
                />
              </svg>
            ) : (
              <span className="size-1.5 rounded-full bg-zinc-300" />
            )}
          </span>
          <span className={cn(s.done ? "text-foreground" : "text-zinc-500")}>
            {s.t}
          </span>
        </li>
      ))}
    </ul>
  )
}
