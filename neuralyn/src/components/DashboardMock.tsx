/**
 * Self-contained aurora analytics dashboard (inline SVG + CSS).
 * No external images — pure gradient-mesh visuals.
 */
export function DashboardMock() {
  return (
    <div className="bg-card/90 p-3 backdrop-blur-xl sm:p-5">
      {/* top bar */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-aurora-rose/80" />
          <span className="size-2.5 rounded-full bg-aurora-cyan/80" />
          <span className="size-2.5 rounded-full bg-aurora-lime/80" />
        </div>
        <div className="hidden gap-2 sm:flex">
          {["Overview", "Funnels", "Forecasts"].map((t, i) => (
            <span
              key={t}
              className={
                "rounded-md px-3 py-1 text-xs font-medium " +
                (i === 0
                  ? "bg-aurora-violet/25 text-fg"
                  : "text-muted-foreground")
              }
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-12 gap-3">
        {/* KPI cards */}
        {[
          { k: "Revenue", v: "$1.42M", d: "+18.2%", c: "var(--color-aurora-cyan)" },
          { k: "Active users", v: "84,920", d: "+6.4%", c: "var(--color-aurora-violet)" },
          { k: "Churn", v: "1.7%", d: "-0.9%", c: "var(--color-aurora-magenta)" },
        ].map((kpi) => (
          <div
            key={kpi.k}
            className="col-span-4 rounded-xl border border-border bg-bg/50 p-3"
          >
            <p className="text-[10px] uppercase tracking-wide text-muted-foreground sm:text-xs">
              {kpi.k}
            </p>
            <p className="mt-1 text-base font-semibold sm:text-2xl">{kpi.v}</p>
            <p className="text-[10px] sm:text-xs" style={{ color: kpi.c }}>
              {kpi.d}
            </p>
          </div>
        ))}

        {/* main chart */}
        <div className="col-span-12 rounded-xl border border-border bg-bg/50 p-3 sm:col-span-8">
          <div className="mb-2 flex items-center justify-between">
            <p className="text-xs font-medium text-muted-foreground">
              Neural revenue forecast
            </p>
            <p className="text-xs text-aurora-cyan">live</p>
          </div>
          <svg viewBox="0 0 320 120" className="h-24 w-full sm:h-32">
            <defs>
              <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--color-aurora-violet)" stopOpacity="0.55" />
                <stop offset="100%" stopColor="var(--color-aurora-violet)" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="line" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="var(--color-aurora-cyan)" />
                <stop offset="55%" stopColor="var(--color-aurora-violet)" />
                <stop offset="100%" stopColor="var(--color-aurora-magenta)" />
              </linearGradient>
            </defs>
            <path
              d="M0,95 C40,80 60,55 95,60 C130,65 150,30 190,38 C230,46 250,20 290,14 L320,10 L320,120 L0,120 Z"
              fill="url(#area)"
            />
            <path
              d="M0,95 C40,80 60,55 95,60 C130,65 150,30 190,38 C230,46 250,20 290,14 L320,10"
              fill="none"
              stroke="url(#line)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* donut / segments */}
        <div className="col-span-12 rounded-xl border border-border bg-bg/50 p-3 sm:col-span-4">
          <p className="mb-2 text-xs font-medium text-muted-foreground">
            Cohort mix
          </p>
          <svg viewBox="0 0 100 100" className="mx-auto h-24 w-24">
            <defs>
              <linearGradient id="seg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="var(--color-aurora-cyan)" />
                <stop offset="100%" stopColor="var(--color-aurora-magenta)" />
              </linearGradient>
            </defs>
            <circle
              cx="50"
              cy="50"
              r="38"
              fill="none"
              stroke="var(--color-border)"
              strokeWidth="12"
            />
            <circle
              cx="50"
              cy="50"
              r="38"
              fill="none"
              stroke="url(#seg)"
              strokeWidth="12"
              strokeDasharray="172 239"
              strokeLinecap="round"
              transform="rotate(-90 50 50)"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}
