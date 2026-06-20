import { ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/Reveal"

const ENTRIES = [
  {
    tag: "Case Study",
    title: "Lumen — a launch film that breathes",
    excerpt:
      "How we built a single-scroll launch story for a hardware debut, layered five depth planes deep.",
    grad: "linear-gradient(135deg, #2c1810 0%, #b8743a 120%)",
  },
  {
    tag: "Essay",
    title: "On building for the eternal",
    excerpt:
      "Why we design slow, durable systems instead of disposable campaigns — and what that costs.",
    grad: "linear-gradient(135deg, #161310 0%, #6f4a2e 120%)",
  },
  {
    tag: "Field Note",
    title: "The grammar of scroll",
    excerpt:
      "Pacing, depth and silence: the three levers we pull to turn a page into a story.",
    grad: "linear-gradient(135deg, #1a1a1a 0%, #c2a98a 130%)",
  },
]

export function Journal() {
  return (
    <section id="journal" className="relative bg-[#f6f4ef] py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-accent">
                <span className="h-px w-10 bg-accent" />
                The Journal
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 font-serif text-4xl tracking-display text-[#0b0a08] sm:text-6xl">
                Notes from the
                <span className="italic text-[#6f6f6f]"> deep work.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.16}>
            <a
              href="#reach"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById("reach")?.scrollIntoView({ behavior: "smooth" })
              }}
              className="group inline-flex cursor-pointer items-center gap-2 text-sm text-[#0b0a08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Read the archive
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {ENTRIES.map((e, i) => (
            <Reveal key={e.title} delay={i * 0.08}>
              <article className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-black/10 bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_60px_-28px_rgba(0,0,0,0.35)]">
                <div
                  className="relative aspect-[4/3] overflow-hidden"
                  style={{ background: e.grad }}
                >
                  <div className="grain absolute inset-0" />
                  <span className="absolute left-4 top-4 rounded-full bg-black/40 px-3 py-1 text-[0.65rem] uppercase tracking-[0.2em] text-white backdrop-blur">
                    {e.tag}
                  </span>
                  <span className="absolute bottom-4 right-4 font-serif text-7xl text-white/15">
                    0{i + 1}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif text-2xl text-[#0b0a08]">
                    {e.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#6f6f6f]">
                    {e.excerpt}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm text-accent">
                    Read entry
                    <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
