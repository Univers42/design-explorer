import { useState } from "react"
import { cn } from "@/lib/utils"
import { showcase } from "@/data"

const tabs = ["Catalog", "Health", "Actions"] as const

export default function Showcase() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("Catalog")

  return (
    <section
      id="showcase"
      className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 md:px-10 md:py-32"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-cyan">
            # showcase
          </span>
          <h2 className="mt-4 font-mono text-[clamp(2rem,5vw,3.4rem)] font-extrabold tracking-tighter">
            A portal that feels alive under the cursor.
          </h2>
        </div>

        {/* tab toggle — every button works */}
        <div className="inline-flex rounded-full liquid-glass p-1.5">
          {tabs.map((t) => (
            <button
              key={t}
              type="button"
              data-cursor="hover"
              onClick={() => setTab(t)}
              className={cn(
                "rounded-full px-5 py-2 font-mono text-sm transition-all",
                tab === t
                  ? "bg-acid text-bg shadow-[0_0_20px_rgba(173,255,47,0.4)]"
                  : "text-muted hover:text-fg"
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* faux terminal window */}
      <div className="mt-12 overflow-hidden rounded-3xl border border-line bg-bg-soft shadow-2xl">
        <div className="flex items-center gap-2 border-b border-line bg-surface px-5 py-3.5">
          <span className="size-3 rounded-full bg-destructive/80" />
          <span className="size-3 rounded-full bg-acid/70" />
          <span className="size-3 rounded-full bg-cyan/70" />
          <span className="ml-3 font-mono text-xs text-faint">
            cursor.dev — {tab.toLowerCase()}
          </span>
        </div>

        <div className="p-6 md:p-10">
          {tab === "Catalog" && (
            <div className="grid gap-5 md:grid-cols-3">
              {showcase.map((c) => (
                <article
                  key={c.title}
                  data-cursor="view"
                  className={cn(
                    "group relative overflow-hidden rounded-2xl border border-line bg-gradient-to-br p-6 transition-transform duration-300 hover:-translate-y-1",
                    c.tint
                  )}
                >
                  <span className="font-mono text-[11px] uppercase tracking-widest text-bg/0 [color:var(--color-fg)] opacity-70">
                    {c.tag}
                  </span>
                  <h3 className="mt-3 font-mono text-2xl font-extrabold tracking-tight">
                    {c.title}
                  </h3>
                  <p className="mt-2 font-mono text-xs text-fg/70">{c.meta}</p>
                  <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-bg/40">
                    <div className="h-full w-2/3 rounded-full bg-acid transition-all duration-500 group-hover:w-full" />
                  </div>
                </article>
              ))}
            </div>
          )}

          {tab === "Health" && (
            <div className="font-mono text-sm leading-7">
              <p className="text-faint">
                <span className="text-acid">$</span> cursor health --watch
              </p>
              {[
                ["payments-api", "99.97%", "ok"],
                ["search-index", "99.95%", "ok"],
                ["edge-worker", "99.40%", "warn"],
                ["auth-svc", "100.0%", "ok"],
              ].map(([name, slo, state]) => (
                <p key={name} className="flex items-center gap-3">
                  <span
                    className={cn(
                      "inline-block size-2 rounded-full",
                      state === "ok" ? "bg-acid" : "bg-destructive"
                    )}
                  />
                  <span className="w-40 text-fg">{name}</span>
                  <span className="text-cyan">{slo}</span>
                  <span className="text-faint">slo · last 24h</span>
                </p>
              ))}
              <p className="mt-2 text-faint caret">stream open </p>
            </div>
          )}

          {tab === "Actions" && (
            <div className="grid gap-4 md:grid-cols-2">
              {[
                ["Scaffold service", "golden-path · 47s avg"],
                ["Rotate credentials", "scoped · audited"],
                ["Trigger migration", "owner-approved"],
                ["Open runbook", "incident · on-call"],
              ].map(([title, meta]) => (
                <button
                  key={title}
                  type="button"
                  data-magnetic
                  className="scan flex items-center justify-between rounded-2xl border border-line bg-surface px-5 py-4 text-left transition-colors hover:border-acid"
                >
                  <span className="font-mono text-sm font-semibold">{title}</span>
                  <span className="font-mono text-[11px] text-faint">{meta}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
