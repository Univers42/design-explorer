import { Compass, Sparkles, Clock, ShieldCheck } from "lucide-react"
import { useReveal } from "@/lib/useReveal"
import { cn } from "@/lib/utils"

const FEATURES = [
  {
    no: "01",
    icon: Compass,
    title: "Great questions unearth hidden gems",
    body: "The best answers come from asking the right questions. Start your search with purpose — Nexora frames the inquiry, you take the shot.",
    tag: "Found in curiosity",
  },
  {
    no: "02",
    icon: Sparkles,
    title: "Where knowledge begins",
    body: "Every thread you pull develops into something clearer. Nexora keeps the grain, loses the noise.",
    tag: "Developed by AI",
  },
  {
    no: "03",
    icon: Clock,
    title: "Answers in real time",
    body: "From complex topics to quick facts, trust what you learn from every search you perform — no waiting on the darkroom.",
    tag: "Exposed instantly",
  },
  {
    no: "04",
    icon: ShieldCheck,
    title: "Receipts on every frame",
    body: "Sources are stamped, dated, and traceable. Confidence you can hold up to the light.",
    tag: "Archival quality",
  },
]

export function Features() {
  const ref = useReveal<HTMLDivElement>()
  return (
    <section id="features" className="relative scroll-mt-24 py-20 sm:py-28">
      <div ref={ref} className="reveal mx-auto max-w-7xl px-5 sm:px-8">
        <header className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-type text-xs uppercase tracking-[0.3em] text-rust">
              The Contact Sheet
            </span>
            <h2 className="mt-3 max-w-xl font-display text-4xl leading-tight text-ink sm:text-5xl">
              Four exposures of a smarter search.
            </h2>
          </div>
          <p className="max-w-xs font-body text-ink-soft md:text-right">
            Ask with confidence. Powered by AI — printed with the warmth of film.
          </p>
        </header>

        <div className="grid gap-6 sm:grid-cols-2">
          {FEATURES.map((f, i) => (
            <article
              key={f.no}
              className={cn(
                "scanlines group relative overflow-hidden rounded-sm border border-ink/15 bg-[#fbf4e3] p-7 shadow-[0_14px_30px_-18px_rgba(28,18,8,0.5)] transition-transform duration-500 hover:-translate-y-1",
                i % 2 === 0 ? "rotate-[-0.6deg]" : "rotate-[0.6deg]"
              )}
            >
              {/* sprocket edge */}
              <div className="sprockets pointer-events-none absolute inset-y-0 left-0 w-3 opacity-40" aria-hidden />

              <div className="flex items-start justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-sm bg-teal/15 text-teal-deep ring-1 ring-teal/30">
                  <f.icon className="h-6 w-6" />
                </span>
                <span className="font-display text-4xl text-cream-deep">{f.no}/</span>
              </div>

              <h3 className="mt-6 font-display text-2xl leading-snug text-ink">
                {f.title}
              </h3>
              <div className="mt-4 h-px w-full bg-ink/15" />
              <p className="mt-4 font-body text-[15px] leading-relaxed text-ink-soft">
                {f.body}
              </p>

              <span className="mt-5 inline-block font-type text-[11px] uppercase tracking-[0.24em] text-rust">
                {f.tag}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
