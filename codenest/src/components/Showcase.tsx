import { CheckCircle2 } from "lucide-react"
import { FadeUp } from "@/components/FadeUp"

const CODE = [
  { n: "1", t: "function ship(project) {" },
  { n: "2", t: "  const review = ai.review(project)" },
  { n: "3", t: "  if (review.passing) {" },
  { n: "4", t: "    return deploy(project) // 🚀" },
  { n: "5", t: "  }" },
  { n: "6", t: "  return iterate(review.notes)" },
  { n: "7", t: "}" },
]

const OUTCOMES = [
  "A deployed app on a real URL",
  "A reviewed pull request history",
  "A recruiter-ready case study",
]

export function Showcase() {
  return (
    <section id="projects" className="px-3 py-20 sm:px-5 lg:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2">
        {/* Editor mock */}
        <FadeUp>
          <div className="border-[4px] border-ink bg-ink shadow-[12px_12px_0_0_var(--color-ink)] nb-rot-1">
            <div className="flex items-center gap-2 border-b-[3px] border-ink bg-pink px-3 py-2">
              <span className="size-3 border-2 border-ink bg-paper" />
              <span className="size-3 border-2 border-ink bg-yellow" />
              <span className="size-3 border-2 border-ink bg-cyan" />
              <span className="ml-2 font-mono text-[0.7rem] font-bold uppercase tracking-widest">
                ship.ts
              </span>
            </div>
            <pre className="overflow-x-auto bg-[#101010] p-4 font-mono text-xs leading-6 text-paper sm:text-sm">
              {CODE.map((l) => (
                <div key={l.n} className="flex gap-4">
                  <span className="select-none text-paper/35">{l.n}</span>
                  <code className="text-lime">{l.t}</code>
                </div>
              ))}
            </pre>
            <div className="flex items-center justify-between border-t-[3px] border-ink bg-lime px-3 py-2 font-mono text-[0.7rem] font-bold uppercase">
              <span>build: passing</span>
              <span>deployed in 0.8s</span>
            </div>
          </div>
        </FadeUp>

        {/* Copy */}
        <FadeUp delay={0.1}>
          <div>
            <span className="nb-tag nb-rot-2">Project-based</span>
            <h2 className="mt-5 font-display text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-5xl">
              You don't finish
              <br />
              with notes.
              <br />
              <span className="text-pink">You finish with proof.</span>
            </h2>
            <p className="mt-5 max-w-md font-grotesk text-base leading-relaxed text-ink/80">
              Every track ends in a portfolio you can hand to a hiring manager.
              Real code, real reviews, really shipped.
            </p>

            <ul className="mt-7 space-y-3">
              {OUTCOMES.map((o) => (
                <li
                  key={o}
                  className="flex items-center gap-3 border-[3px] border-ink bg-paper px-4 py-3 font-grotesk font-bold shadow-[4px_4px_0_0_var(--color-ink)]"
                >
                  <CheckCircle2 className="size-5 shrink-0" strokeWidth={2.6} />
                  {o}
                </li>
              ))}
            </ul>
          </div>
        </FadeUp>
      </div>
    </section>
  )
}
