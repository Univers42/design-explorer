import { BlurIn, PopIn } from "./Reveal"
import { Triangle, Circle, Zigzag } from "./Shapes"

const steps = [
  {
    n: "01",
    title: "Connect your stack",
    body: "Plug in your apps in two clicks. Hero maps your data and surfaces the busywork worth killing first.",
    bg: "bg-pink",
  },
  {
    n: "02",
    title: "Describe the outcome",
    body: "Type what you want done. Our AI drafts the full workflow — triggers, branches, actions — ready to review.",
    bg: "bg-teal",
  },
  {
    n: "03",
    title: "Ship & relax",
    body: "Hit go. Agents run 24/7, learn from every run, and ping you only when a human really matters.",
    bg: "bg-yellow",
  },
]

export function HowItWorks() {
  return (
    <section id="how" className="relative overflow-hidden bg-ink px-4 py-24 text-background lg:px-8">
      <Zigzag className="absolute left-6 top-10 opacity-80" size={140} color="#ffd23f" />
      <Triangle className="absolute right-10 bottom-12 rotate-12 animate-wiggle" size={70} color="#ff5d9e" />
      <Circle className="absolute right-1/4 top-12 animate-float" size={48} color="#2ec4b6" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-14 max-w-2xl">
          <BlurIn>
            <span className="inline-flex items-center gap-2 rounded-full bg-teal px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-ink mBorder-2">
              How it works
            </span>
          </BlurIn>
          <BlurIn delay={0.1}>
            <h2 className="mt-4 font-display text-4xl font-bold leading-[1.05] sm:text-5xl">
              From chaos to autopilot in{" "}
              <span className="text-yellow">three moves</span>.
            </h2>
          </BlurIn>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <PopIn key={s.n} delay={i * 0.1} rotate={i % 2 === 0 ? -1.5 : 1.5}>
              <div className="h-full rounded-2xl bg-background p-7 text-ink mBorder mShadow-lg">
                <span className={`mb-5 inline-grid h-16 w-16 place-items-center rounded-2xl ${s.bg} font-display text-2xl font-bold mBorder-2`}>
                  {s.n}
                </span>
                <h3 className="mb-2 font-display text-2xl font-bold">{s.title}</h3>
                <p className="font-semibold leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            </PopIn>
          ))}
        </div>
      </div>
    </section>
  )
}
