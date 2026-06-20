import { SHOWCASE } from "@/data"
import { Reveal } from "./Reveal"
import { ArrowUpRight } from "lucide-react"

export function Showcase() {
  return (
    <section id="product" className="mx-auto max-w-[1200px] px-5 py-28 sm:px-8 sm:py-40">
      <Reveal>
        <div className="grid items-end gap-8 md:grid-cols-[1.4fr_1fr]">
          <h2 className="type-giant max-w-[18ch]">
            One calm place for{" "}
            <span className="serif-italic" style={{ fontSize: "1.1em" }}>
              everyone
            </span>
            .
          </h2>
          <p className="text-[1.05rem] leading-relaxed text-ink-soft/75">
            Peoplekit strips HR down to what matters and makes it beautiful. No
            clutter, no tabs you'll never open — just the few things teams
            actually need, done exceptionally well.
          </p>
        </div>
      </Reveal>

      <div className="mt-16 grid gap-5 md:grid-cols-2">
        {SHOWCASE.map((s, i) => (
          <Reveal key={s.tag} delay={i * 0.08}>
            <article
              className={
                "group relative flex h-full min-h-[360px] flex-col justify-between overflow-hidden rounded-[28px] p-8 transition-transform duration-500 hover:-translate-y-1 sm:p-10 " +
                (i === 0
                  ? "btn-accent"
                  : "border border-line bg-paper-2")
              }
            >
              {/* Oversized ghost numeral */}
              <span
                className="pointer-events-none absolute -right-4 -top-10 select-none text-[12rem] font-bold leading-none opacity-[0.08]"
                style={{ letterSpacing: "-0.06em" }}
              >
                {i + 1}
              </span>
              <span className="label-kicker opacity-70">{s.tag}</span>
              <div className="mt-auto">
                <h3 className="max-w-[16ch] text-[clamp(1.6rem,3vw,2.4rem)] font-medium leading-[1.05]">
                  {s.title}
                </h3>
                <p
                  className={
                    "mt-4 max-w-[44ch] text-[1rem] leading-relaxed " +
                    (i === 0 ? "text-accent-ink/75" : "text-ink-soft/75")
                  }
                >
                  {s.body}
                </p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium">
                  Explore
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
