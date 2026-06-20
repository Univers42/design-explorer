const ORGS = [
  "NASA·JPL",
  "ESA",
  "USGS",
  "Mapbox·Labs",
  "OpenStreetMap",
  "NOAA",
  "CartoStack",
]

export function LogoStrip() {
  return (
    <section className="border-y border-green-dim bg-card/40 py-8">
      <div className="mx-auto max-w-6xl px-4">
        <p className="mb-6 text-center text-xs uppercase tracking-[0.3em] text-green-dim">
          <span className="text-green">//</span> trusted by mapping teams worldwide
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          {ORGS.map((o) => (
            <span
              key={o}
              className="font-mono text-sm text-muted-foreground transition-colors hover:text-green"
            >
              {o}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
