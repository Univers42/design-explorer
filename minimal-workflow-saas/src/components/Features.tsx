import {
  Workflow,
  FileText,
  GitBranch,
  Bell,
  ShieldCheck,
  Gauge,
} from "lucide-react"
import { Reveal } from "./Reveal"

const FEATURES = [
  {
    icon: Workflow,
    title: "Capture once, reuse forever",
    body: "Record a process a single time and Script turns it into a reusable, versioned playbook your whole team can follow.",
    span: "md:col-span-2 md:row-span-2",
    tone: "var(--color-primary-soft)",
    fg: "var(--color-primary)",
    big: true,
  },
  {
    icon: FileText,
    title: "Auto-written manuals",
    body: "Every click becomes a clean, annotated step.",
    span: "",
    tone: "var(--color-accent-soft)",
    fg: "var(--color-accent)",
  },
  {
    icon: GitBranch,
    title: "Branch by role",
    body: "Different paths for admins, hires & ops.",
    span: "",
    tone: "var(--color-amber-soft)",
    fg: "var(--color-amber)",
  },
  {
    icon: Bell,
    title: "Smart nudges",
    body: "Reminders fire only when a step actually stalls.",
    span: "md:col-span-2",
    tone: "var(--color-primary-soft)",
    fg: "var(--color-primary)",
  },
  {
    icon: ShieldCheck,
    title: "Audit-ready",
    body: "Immutable history on every change.",
    span: "",
    tone: "var(--color-accent-soft)",
    fg: "var(--color-accent)",
  },
  {
    icon: Gauge,
    title: "Zero learning curve",
    body: "If you can write a to-do, you can run Script.",
    span: "",
    tone: "var(--color-amber-soft)",
    fg: "var(--color-amber)",
  },
]

export default function Features() {
  return (
    <section id="features" className="px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="step-tag text-[color:var(--color-primary)]">
            // everything in its tile
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--color-ink)] sm:text-4xl">
            A workflow tool that finally feels calm
          </h2>
          <p className="mt-3 text-[15px] text-[var(--color-ink-soft)]">
            Each capability lives in its own modular tile — composable, predictable,
            never in your way.
          </p>
        </Reveal>

        <div className="mt-12 grid auto-rows-[176px] grid-cols-1 gap-[var(--bento-gap)] sm:grid-cols-2 md:grid-cols-3">
          {FEATURES.map((f, i) => {
            const Icon = f.icon
            return (
              <Reveal
                key={f.title}
                delay={i * 0.06}
                className={`bento bento-hover ${f.span} flex flex-col p-6`}
              >
                <span
                  className="grid size-11 place-items-center rounded-2xl"
                  style={{ background: f.tone }}
                >
                  <Icon className="size-5" style={{ color: f.fg }} />
                </span>
                <h3
                  className={`mt-4 font-bold tracking-tight text-[var(--color-ink)] ${
                    f.big ? "text-xl" : "text-[15px]"
                  }`}
                >
                  {f.title}
                </h3>
                <p
                  className={`mt-1.5 text-[var(--color-ink-soft)] ${
                    f.big ? "text-[14px] leading-relaxed" : "text-[12.5px] leading-relaxed"
                  }`}
                >
                  {f.body}
                </p>
                {f.big && (
                  <div className="mt-auto flex flex-wrap gap-2 pt-4">
                    {["Slack", "Notion", "Linear", "GitHub", "Figma"].map((t) => (
                      <span
                        key={t}
                        className="step-tag rounded-lg border border-[var(--color-line)] bg-[var(--color-page)] px-2.5 py-1 text-[var(--color-ink-soft)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
