import { Columns3, MessageSquare, CalendarDays } from "lucide-react"

const VIEWS = [
  {
    icon: Columns3,
    name: "Board",
    desc: "Drag work across glass columns. Nexar re-flows the plan as deadlines move.",
  },
  {
    icon: CalendarDays,
    name: "Timeline",
    desc: "See the whole quarter at a glance — translucent lanes, no clutter.",
  },
  {
    icon: MessageSquare,
    name: "Crew chat",
    desc: "Threads attached to the work itself. Decisions never get lost again.",
  },
]

export function Workspace() {
  return (
    <section id="workspace" className="px-4 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c08bff]">
          The workspace
        </span>
        <h2 className="mx-auto mt-3 max-w-3xl text-balance font-serif-display text-4xl text-white sm:text-5xl">
          One calm surface for the whole crew
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-white/70">
          Switch views without switching apps. Everything renders on the same
          frosted glass, so context never breaks.
        </p>
      </div>

      <div className="mx-auto mt-12 grid max-w-6xl gap-5 md:grid-cols-3">
        {VIEWS.map((v) => {
          const Icon = v.icon
          return (
            <div
              key={v.name}
              className="glass glass-sheen rounded-3xl p-7 text-center transition-transform hover:-translate-y-1"
            >
              <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-[#7c7cff] to-[#36e0d2] text-white shadow-lg">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-white">{v.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">{v.desc}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
