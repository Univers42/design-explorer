import { Quote, Star } from "lucide-react"
import { FadeUp } from "./FadeUp"

export function Testimonial() {
  return (
    <section id="perks" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="kraft-panel sketch-box-2 shadow-stamp-ink relative overflow-hidden p-8 sm:p-12 md:p-16">
        {/* tape corners */}
        <span className="absolute -left-6 -top-3 h-7 w-28 rotate-[-8deg] bg-tape opacity-80" />
        <span className="absolute -right-7 -bottom-2 h-7 w-28 rotate-[6deg] bg-tape opacity-80" />

        <div className="grid items-center gap-10 md:grid-cols-[1.4fr_1fr]">
          {/* quote */}
          <div>
            <Quote className="mb-4 size-10 fill-clay text-clay" />
            <FadeUp>
              <p className="font-display text-2xl font-bold leading-snug tracking-tight text-marker sm:text-3xl">
                "I switched on a Tuesday, doodled my savings goal on a napkin,
                and Evergreen actually{" "}
                <span className="marker">hit it three weeks early.</span> First
                bank that talks to me like a human."
              </p>
            </FadeUp>
            <FadeUp delay={0.15}>
              <div className="mt-7 flex items-center gap-4">
                <span className="grid size-12 place-items-center rounded-full border-[2.5px] border-marker bg-clay font-display text-lg font-extrabold text-paper rot-2">
                  MR
                </span>
                <div>
                  <p className="font-mono-raw text-sm font-bold text-marker">
                    Maya R.
                  </p>
                  <p className="font-hand text-base text-clay">
                    freelance illustrator, 2 yrs in
                  </p>
                </div>
                <div className="ml-auto hidden gap-0.5 sm:flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-highlight text-marker" />
                  ))}
                </div>
              </div>
            </FadeUp>
          </div>

          {/* hand-drawn donut "chart" scrap */}
          <FadeUp delay={0.2}>
            <div className="sketch-box rot-3 mx-auto flex max-w-xs flex-col items-center bg-paper p-6 shadow-stamp">
              <p className="mb-3 font-mono-raw text-xs font-bold uppercase tracking-wider text-pencil">
                Where Maya's $ went
              </p>
              <svg viewBox="0 0 120 120" className="size-40">
                {/* donut segments sketched with rough strokes */}
                <circle cx="60" cy="60" r="44" fill="none" stroke="#1a1a1a" strokeWidth="22" />
                <circle cx="60" cy="60" r="44" fill="none" stroke="#7a8c3e" strokeWidth="22"
                  strokeDasharray="120 277" transform="rotate(-90 60 60)" />
                <circle cx="60" cy="60" r="44" fill="none" stroke="#c46b2d" strokeWidth="22"
                  strokeDasharray="80 277" strokeDashoffset="-120" transform="rotate(-90 60 60)" />
                <circle cx="60" cy="60" r="44" fill="none" stroke="#c4a77d" strokeWidth="22"
                  strokeDasharray="55 277" strokeDashoffset="-200" transform="rotate(-90 60 60)" />
                <circle cx="60" cy="60" r="33" fill="#faf8f2" stroke="#1a1a1a" strokeWidth="2" />
              </svg>
              <div className="mt-3 grid w-full grid-cols-1 gap-1 font-mono-raw text-xs text-marker">
                <span className="flex items-center gap-2"><i className="inline-block size-3 bg-moss" /> Saved &amp; invested</span>
                <span className="flex items-center gap-2"><i className="inline-block size-3 bg-clay" /> Studio rent</span>
                <span className="flex items-center gap-2"><i className="inline-block size-3 bg-kraft" /> Coffee, obviously</span>
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
