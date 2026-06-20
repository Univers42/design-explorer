import { Reveal } from "@/components/Reveal"

const steps = [
  {
    n: "01",
    title: "Connect your stack",
    body: "Hook up your CRM and inbox in minutes. Kresna pulls in every contact, deal and conversation.",
    color: "bg-pop-yellow",
  },
  {
    n: "02",
    title: "Set your playbook",
    body: "Pick goals, tone and guardrails. Kresna learns your ICP and writes in your brand voice.",
    color: "bg-pop-cyan",
  },
  {
    n: "03",
    title: "Let it run",
    body: "Enrich, sequence, follow up and forecast on autopilot. You approve; Kresna does the typing.",
    color: "bg-pop-lilac",
  },
  {
    n: "04",
    title: "Watch deals close",
    body: "Hot leads land on the right rep at the right moment. Pipeline you can actually forecast.",
    color: "bg-pop-pink",
  },
]

export function Workflow() {
  return (
    <section id="workflow" className="border-y-[3px] border-ink bg-ink px-3 py-20 sm:px-5 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span className="nb-tag bg-pop-yellow">// How it works</span>
          <h2 className="mt-5 max-w-2xl text-4xl text-paper sm:text-5xl">
            From inbox chaos to{" "}
            <span className="hand text-pop-yellow">closed-won</span> in four steps.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.06}>
              <div className="nb-press h-full border-[3px] border-ink bg-paper-2 p-6 shadow-[6px_6px_0_0_#ffe600]">
                <span
                  className={`mono inline-grid h-12 w-14 place-items-center border-[3px] border-ink ${s.color} text-xl font-700 shadow-[3px_3px_0_0_#0e1014]`}
                >
                  {s.n}
                </span>
                <h3 className="mt-5 text-xl font-700">{s.title}</h3>
                <p className="mt-2 text-base font-500 leading-relaxed text-ink/75">
                  {s.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
