import { useMemo, useState } from "react"
import { ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react"
import { FITTINGS } from "@/data"
import { cn } from "@/lib/utils"

type Row = (typeof FITTINGS)[number]
type Key = keyof Row

const STATUS: Record<string, { dot: string; label: string; text: string }> = {
  active: { dot: "var(--blue)", label: "In progress", text: "text-primary" },
  warn: { dot: "var(--amber)", label: "Needs review", text: "text-amber" },
  ok: { dot: "var(--green)", label: "Delivered", text: "text-green" },
  idle: { dot: "var(--muted-foreground)", label: "Queued", text: "text-muted-foreground" },
}

const COLS: { key: Key; label: string; align?: string }[] = [
  { key: "id", label: "Case" },
  { key: "patient", label: "Patient" },
  { key: "limb", label: "Limb" },
  { key: "stage", label: "Stage" },
  { key: "pct", label: "Progress", align: "text-right" },
  { key: "status", label: "Status" },
]

export function Pipeline() {
  const [sortKey, setSortKey] = useState<Key>("pct")
  const [dir, setDir] = useState<1 | -1>(-1)
  const [filter, setFilter] = useState<string>("all")

  const rows = useMemo(() => {
    let r = [...FITTINGS]
    if (filter !== "all") r = r.filter((x) => x.status === filter)
    r.sort((a, b) => {
      const av = a[sortKey]
      const bv = b[sortKey]
      if (typeof av === "number" && typeof bv === "number") return (av - bv) * dir
      return String(av).localeCompare(String(bv)) * dir
    })
    return r
  }, [sortKey, dir, filter])

  const toggleSort = (k: Key) => {
    if (k === sortKey) setDir((d) => (d === 1 ? -1 : 1))
    else {
      setSortKey(k)
      setDir(1)
    }
  }

  const filters = [
    { id: "all", label: "All" },
    { id: "active", label: "In progress" },
    { id: "warn", label: "Review" },
    { id: "ok", label: "Delivered" },
    { id: "idle", label: "Queued" },
  ]

  return (
    <section id="pipeline" className="border-b py-10">
      <div className="mx-auto max-w-[1320px] px-3 sm:px-4">
        <div className="mb-4">
          <div className="font-mono text-[10.5px] uppercase tracking-wider text-primary">Pipeline / fittings</div>
          <h2 className="mt-1 text-[1.5rem] font-semibold tracking-tight">Live fitting queue</h2>
          <p className="mt-1 max-w-xl text-[12.5px] text-muted-foreground">
            Every case moves scan → print → calibrate → fit → deliver. Sort columns or filter by status — the same view your clinician shares with you.
          </p>
        </div>

        <div className="panel overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b px-2.5 py-2">
            <div className="flex flex-wrap gap-1">
              {filters.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  className={cn(
                    "cursor-pointer rounded-[5px] border px-2.5 py-1 font-mono text-[10.5px] uppercase tracking-wide transition-colors focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none",
                    filter === f.id
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-secondary text-muted-foreground hover:text-foreground"
                  )}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <span className="num font-mono text-[10.5px] tabular-nums text-muted-foreground">
              {rows.length} / {FITTINGS.length} cases
            </span>
          </div>

          <div className="scroll-thin overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="sticky top-0 bg-secondary/70 backdrop-blur">
                  {COLS.map((c) => {
                    const active = c.key === sortKey
                    return (
                      <th
                        key={c.key}
                        className={cn(
                          "select-none px-3 py-2 font-mono text-[10px] font-medium uppercase tracking-wider text-muted-foreground",
                          c.align
                        )}
                      >
                        <button
                          type="button"
                          onClick={() => toggleSort(c.key)}
                          className={cn(
                            "inline-flex cursor-pointer items-center gap-1 transition-colors hover:text-foreground",
                            active && "text-primary",
                            c.align === "text-right" && "flex-row-reverse"
                          )}
                        >
                          {c.label}
                          {active ? (
                            dir === 1 ? <ArrowUp className="size-3" /> : <ArrowDown className="size-3" />
                          ) : (
                            <ArrowUpDown className="size-3 opacity-50" />
                          )}
                        </button>
                      </th>
                    )
                  })}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => {
                  const s = STATUS[r.status]
                  return (
                    <tr
                      key={r.id}
                      className="border-t border-border/70 transition-colors hover:bg-accent/60"
                    >
                      <td className="num px-3 py-2 text-[12px] font-medium tabular-nums">{r.id}</td>
                      <td className="px-3 py-2 text-[12.5px]">{r.patient}</td>
                      <td className="px-3 py-2 text-[12px] text-muted-foreground">{r.limb}</td>
                      <td className="px-3 py-2 text-[12px]">{r.stage}</td>
                      <td className="px-3 py-2">
                        <div className="flex items-center justify-end gap-2">
                          <div className="hidden h-1.5 w-24 overflow-hidden rounded-full bg-secondary sm:block">
                            <div
                              className="h-full rounded-full"
                              style={{ width: `${r.pct}%`, background: s.dot }}
                            />
                          </div>
                          <span className="num w-9 text-right text-[12px] tabular-nums">{r.pct}%</span>
                        </div>
                      </td>
                      <td className="px-3 py-2">
                        <span className={cn("inline-flex items-center gap-1.5 text-[11.5px] font-medium", s.text)}>
                          <span
                            className={cn("status-dot", r.status === "active" && "animate-pulse-dot")}
                            style={{ background: s.dot }}
                          />
                          {s.label}
                        </span>
                      </td>
                    </tr>
                  )
                })}
                {rows.length === 0 && (
                  <tr>
                    <td colSpan={COLS.length} className="px-3 py-6 text-center text-[12px] text-muted-foreground">
                      No cases match this filter.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
