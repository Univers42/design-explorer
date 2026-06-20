const LOGOS = ["LINEAR", "STRIPE", "FIGMA", "VERCEL", "NOTION", "AMAZON", "INTERCOM", "RAMP"]

export function LogoStrip() {
  return (
    <section className="border-y border-ink bg-paper py-8" aria-label="Trusted by">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <p className="label mb-5 text-center text-mute">
          Operating system for 30,000+ teams
        </p>
        <div className="relative overflow-hidden">
          <div className="marquee-track flex w-max items-center gap-14">
            {[...LOGOS, ...LOGOS].map((name, i) => (
              <span
                key={i}
                className="text-lg font-extrabold tracking-swiss text-ink/30 transition-colors hover:text-ink"
              >
                {name}
              </span>
            ))}
          </div>
          {/* edge fades */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-paper to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-paper to-transparent" />
        </div>
      </div>
    </section>
  )
}
