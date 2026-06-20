import { AtSign, Send, Share2 } from "lucide-react"
import { Reveal } from "@/components/Reveal"

export function Studio() {
  return (
    <section id="studio" className="border-b border-line">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 py-16 lg:grid-cols-12 lg:py-24">
          {/* label column */}
          <div className="lg:col-span-3">
            <div className="flex items-center gap-3 lg:flex-col lg:items-start lg:gap-4">
              <span className="swiss-index text-sm text-accent">[02]</span>
              <span className="swiss-label text-ink-mute">The Studio</span>
            </div>
          </div>

          {/* statement column */}
          <Reveal className="lg:col-span-9">
            <p className="text-balance text-[clamp(1.6rem,4vw,2.9rem)] font-light leading-[1.12] text-ink">
              We are a small studio of designers, strategists and writers who
              believe the best brands are{" "}
              <span className="font-medium text-accent">systems, not logos</span>{" "}
              — built on a grid, documented with rigour, and made to move.
            </p>

            <div className="mt-12 grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-3">
              {[
                {
                  k: "Philosophy",
                  v: "Clarity over decoration. Every element earns its place on the grid.",
                },
                {
                  k: "Method",
                  v: "Research first, then a system the whole team can run without us.",
                },
                {
                  k: "Output",
                  v: "Strategy, identity, motion and front-end — one continuous language.",
                },
              ].map((c) => (
                <div key={c.k} className="bg-paper p-7">
                  <h3 className="swiss-label mb-3 text-accent">{c.k}</h3>
                  <p className="text-sm leading-relaxed text-ink-soft">{c.v}</p>
                </div>
              ))}
            </div>

            {/* designer line + socials */}
            <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-line pt-7 sm:flex-row sm:items-center">
              <p className="max-w-md text-sm leading-relaxed text-ink-mute">
                Led by{" "}
                <span className="font-medium text-ink">Marlene Aebischer</span>,
                a brand designer with fifteen years across editorial, fintech and
                architecture.
              </p>
              <div className="flex items-center gap-3">
                {[AtSign, Send, Share2].map((Icon, i) => (
                  <a
                    key={i}
                    href="#contact"
                    aria-label={`Brandly social ${i + 1}`}
                    className="flex size-11 items-center justify-center border border-line text-ink transition-colors hover:bg-ink hover:text-paper"
                  >
                    <Icon className="size-4" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
