import { Reveal } from "@/components/Reveal"
import { Database, Send, Brain, GitBranch, LineChart, Plug } from "lucide-react"

const features = [
  {
    icon: Database,
    title: "Lead enrichment",
    body: "Auto-append firmographics, intent signals and verified emails the moment a lead lands.",
    color: "bg-pop-yellow",
  },
  {
    icon: Send,
    title: "Smart sequencing",
    body: "Multi-channel cadences that pause, branch and reschedule based on real engagement.",
    color: "bg-pop-cyan",
  },
  {
    icon: Brain,
    title: "AI follow-ups",
    body: "Context-aware replies drafted in your voice. Approve in one click, or let it autopilot.",
    color: "bg-pop-lilac",
  },
  {
    icon: GitBranch,
    title: "Routing & scoring",
    body: "Score every account and route hot ones to the right rep before they go cold.",
    color: "bg-pop-pink",
  },
  {
    icon: LineChart,
    title: "Live forecasting",
    body: "Pipeline you can trust — Kresna flags slipping deals and projects the quarter daily.",
    color: "bg-pop-lime",
  },
  {
    icon: Plug,
    title: "Plugs into your stack",
    body: "Salesforce, HubSpot, Slack, Gmail and 40+ tools. Two-way sync, no spreadsheets.",
    color: "bg-white",
  },
]

export function Features() {
  return (
    <section id="features" className="px-3 py-20 sm:px-5 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="nb-tag">// What it does</span>
          <h2 className="mt-5 max-w-2xl text-4xl sm:text-5xl">
            Everything your reps hate doing,{" "}
            <span className="bg-pop-blue px-1.5 text-white">automated.</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.05}>
              <article className="nb-press group h-full border-[3px] border-ink bg-paper-2 p-6 shadow-[6px_6px_0_0_#0e1014]">
                <span
                  className={`grid size-12 place-items-center border-[3px] border-ink ${f.color} shadow-[3px_3px_0_0_#0e1014]`}
                >
                  <f.icon className="size-6" strokeWidth={2.5} />
                </span>
                <h3 className="mt-5 text-xl font-700">{f.title}</h3>
                <p className="mt-2 text-base font-500 leading-relaxed text-ink/75">
                  {f.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
