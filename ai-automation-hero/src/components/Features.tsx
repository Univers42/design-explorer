import { Bot, GitBranch, LineChart, ShieldCheck, Workflow, Wand2 } from "lucide-react"
import { BlurIn, PopIn } from "./Reveal"
import { Squiggle, Cross, Diamond } from "./Shapes"

const features = [
  {
    icon: Bot,
    title: "Autonomous AI agents",
    body: "Deploy agents that read, decide, and act across your tools — triaging, routing, and resolving without a human in the loop.",
    bg: "bg-pink",
  },
  {
    icon: Workflow,
    title: "Drag-drop workflows",
    body: "Chain triggers, conditions and actions on a visual canvas. No code, no YAML, no waiting on engineering.",
    bg: "bg-yellow",
  },
  {
    icon: LineChart,
    title: "Real-time analytics",
    body: "See exactly what your automations save — hours reclaimed, costs cut, SLAs beaten — on a live dashboard.",
    bg: "bg-teal",
  },
  {
    icon: GitBranch,
    title: "300+ integrations",
    body: "Slack, HubSpot, Notion, Stripe, Gmail and the rest. If it has an API, Hero already speaks it.",
    bg: "bg-purple",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise-grade trust",
    body: "SOC 2 Type II, granular roles, audit logs and EU data residency. Your data never trains anyone's model.",
    bg: "bg-orange",
  },
  {
    icon: Wand2,
    title: "Prompt-to-flow magic",
    body: "Describe the outcome in plain English and watch Hero draft the entire automation for you to tweak and ship.",
    bg: "bg-blue",
  },
]

export function Features() {
  return (
    <section id="features" className="relative px-4 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col items-start gap-4">
          <BlurIn>
            <span className="inline-flex items-center gap-2 rounded-full bg-yellow px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-ink mBorder-2">
              <Diamond size={14} /> The toolkit
            </span>
          </BlurIn>
          <BlurIn delay={0.1}>
            <h2 className="relative max-w-3xl font-display text-4xl font-bold leading-[1.05] text-ink sm:text-5xl">
              Everything you need to put the boring stuff{" "}
              <span className="relative inline-block text-pink">
                on autopilot
                <Squiggle className="absolute -bottom-2 left-0 w-full" color="#4d6cfa" size={200} />
              </span>
            </h2>
          </BlurIn>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => {
            const Icon = f.icon
            return (
              <PopIn key={f.title} delay={i * 0.06} rotate={i % 2 === 0 ? -1.5 : 1.5}>
                <article className="mPress h-full rounded-2xl bg-card p-6 mBorder mShadow">
                  <div className={`mb-5 grid h-14 w-14 place-items-center rounded-2xl ${f.bg} text-ink mBorder-2`}>
                    <Icon className="h-7 w-7" strokeWidth={2.2} />
                  </div>
                  <h3 className="mb-2 font-display text-xl font-bold text-ink">{f.title}</h3>
                  <p className="text-[0.95rem] font-semibold leading-relaxed text-muted-foreground">
                    {f.body}
                  </p>
                </article>
              </PopIn>
            )
          })}
        </div>

        <Cross className="absolute right-8 top-16 hidden animate-spin-slow lg:block" size={40} color="#9b5de5" />
      </div>
    </section>
  )
}
