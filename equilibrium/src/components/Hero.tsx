import { Infinity as InfinityIcon, ArrowDown, Feather } from "lucide-react"
import { STATS } from "@/data"

const today = new Date().toLocaleDateString("en-US", {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
})

export default function Hero() {
  const scrollTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="top" className="relative overflow-hidden pt-24 sm:pt-28">
      {/* faint halftone field bleeding from the top-right margin */}
      <div className="halftone-fade pointer-events-none absolute -right-20 -top-10 h-72 w-72 opacity-40 [mask-image:radial-gradient(circle,black,transparent_70%)]" />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* masthead rule — like a newspaper banner */}
        <div className="flex items-center justify-between border-y-[1.5px] border-ink py-2">
          <span className="label-mono">Vol. XII — No. 37</span>
          <span className="label-mono hidden sm:inline">The Slow Daily</span>
          <span className="label-mono">{today}</span>
        </div>

        {/* the broadsheet headline */}
        <div className="grid gap-10 py-10 lg:grid-cols-12 lg:gap-8 lg:py-14">
          <div className="lg:col-span-8">
            <p className="label-mono stamp mb-5 inline-flex items-center gap-2 border-[1.5px] border-stamp px-2.5 py-1">
              <Feather size={12} /> A slow-living companion
            </p>

            <h1 className="font-display text-[2.7rem] font-medium leading-[0.98] tracking-tight text-ink sm:text-6xl lg:text-[5.2rem]">
              Live better,
              <br />
              <span className="italic">feel whole</span> — one
              <br />
              printed page a day.
            </h1>

            <p className="dropcap mt-7 max-w-xl font-body text-lg leading-relaxed text-ink-soft">
              Equilibrium is a wellness practice rendered on digital paper. Open
              to a single, distraction-free leaf each morning, set one quiet
              intention, and let your days bind themselves into a calm,
              high-contrast almanac you can actually re-read.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={() => scrollTo("#join")}
                className="ink-btn ink-btn-solid cursor-pointer"
              >
                Begin the practice
              </button>
              <button
                onClick={() => scrollTo("#method")}
                className="ink-btn ink-btn-ghost cursor-pointer"
              >
                Read the method <ArrowDown size={14} />
              </button>
            </div>
          </div>

          {/* the "open device" — a printed page card */}
          <div className="lg:col-span-4">
            <div className="sheet relative h-full p-5">
              {/* device chrome / page header */}
              <div className="flex items-center justify-between border-b-[1.5px] border-ink pb-3">
                <span className="flex items-center gap-1.5 font-display text-base font-semibold">
                  <InfinityIcon size={16} strokeWidth={2} /> Today
                </span>
                <span className="label-mono">06:12</span>
              </div>

              {/* the e-ink mark that "refreshes" */}
              <div className="my-5 grid place-items-center">
                <InfinityIcon
                  size={56}
                  strokeWidth={1.25}
                  className="text-ink"
                  style={{ animation: "eink-refresh 7s steps(1, end) infinite" }}
                />
              </div>

              <p className="font-body text-sm leading-relaxed text-pencil">
                One intention. Three lines. No feed, no glow, no count of likes.
              </p>

              {/* faux ruled writing lines */}
              <div className="mt-4 space-y-3">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="h-px w-full bg-ink/25" />
                ))}
              </div>

              {/* a tiny halftone "mood" gauge */}
              <div className="mt-5 flex items-center justify-between border-t border-ink/20 pt-3">
                <span className="label-mono">Mood</span>
                <span className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span
                      key={i}
                      className={
                        "size-2.5 border border-ink " +
                        (i < 4 ? "bg-ink" : "bg-paper")
                      }
                    />
                  ))}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* stat ledger row, ruled like a table */}
        <dl className="grid grid-cols-2 divide-x divide-ink/20 border-y-[1.5px] border-ink sm:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="px-4 py-5">
              <dt className="font-display text-3xl font-semibold text-ink sm:text-4xl">
                {s.value}
                <span className="font-mono text-base text-pencil">
                  {s.suffix}
                </span>
              </dt>
              <dd className="mt-1 font-body text-sm leading-snug text-pencil">
                {s.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
