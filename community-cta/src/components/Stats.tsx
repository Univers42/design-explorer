const STATS = [
  { v: "5,000+", k: "Active members" },
  { v: "120+", k: "Weekly issues shipped" },
  { v: "4.9/5", k: "Member rating" },
  { v: "98%", k: "Would recommend" },
]

export function Stats() {
  return (
    <section
      id="members"
      className="mx-auto -mt-px max-w-7xl px-5 py-16 sm:px-8"
    >
      <div className="reveal grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.k} className="bg-card p-7 text-center">
            <div className="font-grotesk text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              {s.v}
            </div>
            <div className="mt-2 text-sm font-medium text-muted-foreground">
              {s.k}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
