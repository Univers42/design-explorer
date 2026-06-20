import { Reveal } from "./Reveal"

export function SectionHeading({
  eyebrow,
  title,
  accent,
  sub,
}: {
  eyebrow: string
  title: string
  accent?: string
  sub?: string
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <Reveal>
        <span
          className="inline-flex items-center gap-2 rounded-full border border-line bg-white/70 px-3 py-1 text-xs uppercase tracking-[0.18em] text-muted backdrop-blur-sm"
          style={{ fontFamily: "var(--font-ui)", fontWeight: 500 }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={60}>
        <h2
          className="mt-4 text-3xl leading-tight text-ink md:text-5xl"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          {title}{" "}
          {accent && (
            <em className="grad-text" style={{ fontStyle: "italic" }}>
              {accent}
            </em>
          )}
        </h2>
      </Reveal>
      {sub && (
        <Reveal delay={120}>
          <p
            className="mx-auto mt-4 max-w-xl text-base text-ink-soft/80 md:text-lg"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            {sub}
          </p>
        </Reveal>
      )}
    </div>
  )
}
