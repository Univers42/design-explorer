const NAMES = [
  "Vercel",
  "Linear",
  "Supabase",
  "Raycast",
  "Resend",
  "Cal.com",
  "Framer",
  "Clerk",
]

export function LogoStrip() {
  const row = [...NAMES, ...NAMES]
  return (
    <section className="border-y border-border bg-white/60 py-7">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="mb-5 text-center text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground">
          Builders from teams you know read Orbit
        </p>
        <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
          <div className="marquee flex w-max items-center gap-12">
            {row.map((n, i) => (
              <span
                key={i}
                className="select-none text-xl font-extrabold tracking-tight text-foreground/35"
              >
                {n}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
