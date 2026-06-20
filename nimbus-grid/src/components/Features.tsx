import { FadeUp } from "./FadeUp"
import { features } from "@/data"

export function Features() {
  return (
    <section id="technology" className="relative py-24">
      <div className="mx-auto max-w-[1180px] px-4">
        <FadeUp>
          <span className="eyebrow">Technology</span>
          <h2
            className="mt-3 max-w-2xl font-normal leading-[1.05]"
            style={{ fontSize: "clamp(26px,3vw,42px)" }}
          >
            Capacity that stacks in depth, not just in size.
          </h2>
          <p className="mt-4 max-w-xl text-muted">
            Every workspace is built from layered planes — hot, warm and cold —
            so the right bytes always sit at the right elevation.
          </p>
        </FadeUp>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <FadeUp key={f.title} delay={i * 0.06}>
              <article className="layer-card lift group h-full rounded-2xl p-6">
                <span className="float-badge mb-5 grid size-11 place-items-center rounded-xl bg-glass-strong text-accent-2 transition-colors group-hover:bg-accent-2 group-hover:text-bg">
                  <f.icon className="size-5" />
                </span>
                <h3 className="text-lg text-ink">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.body}</p>
              </article>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  )
}
