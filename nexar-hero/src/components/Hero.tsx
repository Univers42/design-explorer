import { ArrowRight, Sparkles, User, Mic, TrendingUp } from "lucide-react"
import { cn } from "@/lib/utils"
import { TASKS } from "@/data"

function TaskCard({
  task,
  delay,
}: {
  task: (typeof TASKS)[number]
  delay: number
}) {
  const tagColor =
    task.tag === "Blocked"
      ? "text-[#ff7ac2] bg-[#ff7ac2]/15"
      : task.tag === "In review"
        ? "text-[#ffc36b] bg-[#ffc36b]/15"
        : "text-[#36e0d2] bg-[#36e0d2]/15"
  return (
    <div
      className="glass animate-fade-up glass-sheen rounded-2xl p-3.5"
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="flex items-center justify-between">
        <span className="text-[10px] uppercase tracking-wider text-white/55">
          {task.crew}
        </span>
        <span className={cn("rounded-full px-2 py-0.5 text-[10px] font-semibold", tagColor)}>
          {task.tag}
        </span>
      </div>
      <p className="mt-2 text-sm font-medium leading-snug text-white">
        {task.title}
      </p>
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
        <div
          className="h-full rounded-full"
          style={{
            width: `${task.progress}%`,
            background: "linear-gradient(90deg,#7c7cff,#36e0d2)",
          }}
        />
      </div>
      <p className="mt-1.5 text-right text-[10px] text-white/55">{task.progress}%</p>
    </div>
  )
}

export function Hero({ mode }: { mode: "Solo" | "Crew" }) {
  return (
    <section id="top" className="relative px-4 pt-28 pb-16 sm:px-6 sm:pt-32 lg:pt-36">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        {/* ---- copy ---- */}
        <div>
          <span
            className="glass animate-fade-up inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-white/85"
            style={{ animationDelay: "0s" }}
          >
            <Sparkles className="h-3.5 w-3.5 text-[#36e0d2]" />
            Now with Nexar AI insights
          </span>

          <h1
            className="animate-fade-up mt-5 text-balance text-5xl leading-[1.02] text-white sm:text-6xl lg:text-7xl"
            style={{ animationDelay: "0.08s" }}
          >
            <span className="font-serif-display">Speak now</span>{" "}
            <span className="font-serif-display italic text-gradient">to Nexar!</span>
            <span className="mt-3 block text-balance text-lg font-normal leading-relaxed text-white/75 sm:text-xl lg:text-2xl">
              The glass-clear workspace where your crew plans, ships and stays in
              flow — tasks, performance and AI insights on one calm surface.
            </span>
          </h1>

          <div
            className="animate-fade-up mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            style={{ animationDelay: "0.16s" }}
          >
            <a
              href="#pricing"
              onClick={(e) => {
                e.preventDefault()
                document.querySelector("#pricing")?.scrollIntoView({ behavior: "smooth" })
              }}
              className="glass-strong glass-sheen group inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#0b1020] shadow-lg transition-transform hover:scale-[1.03]"
            >
              Start free
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#workspace"
              onClick={(e) => {
                e.preventDefault()
                document.querySelector("#workspace")?.scrollIntoView({ behavior: "smooth" })
              }}
              className="glass inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
            >
              <Mic className="h-4 w-4" />
              See the workspace
            </a>
          </div>

          <div
            className="animate-fade-up mt-7 flex items-center gap-3 text-xs text-white/65"
            style={{ animationDelay: "0.24s" }}
          >
            <div className="flex -space-x-2">
              {["#7c7cff", "#36e0d2", "#ff7ac2", "#ffc36b"].map((c) => (
                <span
                  key={c}
                  className="h-7 w-7 rounded-full border-2 border-white/40"
                  style={{ background: `radial-gradient(circle at 30% 30%, #fff6, ${c})` }}
                />
              ))}
            </div>
            Trusted by 12,000+ teams in flow
          </div>
        </div>

        {/* ---- the glass dashboard showpiece ---- */}
        <div
          className="animate-fade-up relative animate-floaty"
          style={{ animationDelay: "0.2s" }}
        >
          {/* glow behind the panel */}
          <div
            className="aurora-blob"
            style={{
              width: 380,
              height: 380,
              top: "10%",
              left: "20%",
              background: "radial-gradient(circle, rgba(124,124,255,0.7), transparent 70%)",
              opacity: 0.5,
            }}
          />
          <div className="glass-strong relative rounded-[2rem] p-4 sm:p-5">
            {/* greeting row */}
            <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-4">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-[#ff7a8a] to-[#ffab5e] text-white shadow">
                  <User className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-serif-display text-2xl leading-none text-white">
                    Hey, Alex!
                  </p>
                  <p className="mt-0.5 text-xs text-white/60">Active Items · {mode} mode</p>
                </div>
              </div>
              <div className="hidden items-center gap-1.5 sm:flex">
                <span className="text-[11px] text-white/55">Crew:</span>
                <div className="flex -space-x-2">
                  {["#7c7cff", "#36e0d2", "#ff7ac2"].map((c) => (
                    <span
                      key={c}
                      className="h-6 w-6 rounded-full border-2 border-white/40"
                      style={{ background: `radial-gradient(circle at 30% 30%, #fff7, ${c})` }}
                    />
                  ))}
                  <span className="grid h-6 w-6 place-items-center rounded-full border-2 border-white/40 bg-[#0b1020] text-[9px] font-bold text-white">
                    +9
                  </span>
                </div>
              </div>
            </div>

            {/* insight strip */}
            <div className="glass-tint-iris glass mt-4 flex items-center gap-3 rounded-2xl p-3.5">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/20">
                <Sparkles className="h-4 w-4 text-white" />
              </span>
              <p className="text-xs leading-snug text-white/90">
                <span className="font-semibold text-white">Nexar AI:</span> Sprint
                is on track. One item is blocked — want me to re-balance the crew?
              </p>
            </div>

            {/* task grid */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              {TASKS.map((t, i) => (
                <TaskCard key={t.title} task={t} delay={0.3 + i * 0.08} />
              ))}
            </div>

            {/* mini performance footer */}
            <div className="glass mt-3 flex items-center justify-between rounded-2xl p-3.5">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-[#36e0d2]" />
                <span className="text-xs text-white/70">Velocity this week</span>
              </div>
              <span className="font-serif-display text-xl text-white">+18%</span>
            </div>
          </div>

          {/* floating mic chip */}
          <div className="glass-strong absolute -bottom-5 -left-4 hidden items-center gap-2 rounded-full px-4 py-2.5 sm:flex">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-[#7c7cff] to-[#36e0d2]">
              <Mic className="h-3.5 w-3.5 text-white" />
            </span>
            <span className="text-xs font-medium text-white">Speak to Nexar</span>
          </div>
        </div>
      </div>
    </section>
  )
}
