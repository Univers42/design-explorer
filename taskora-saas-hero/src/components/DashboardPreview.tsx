import {
  Home,
  Users,
  BarChart3,
  Calendar,
  Settings,
  Search,
  Bell,
  TrendingUp,
  TrendingDown,
} from "lucide-react"

const STATS = [
  {
    label: "Total Sales",
    value: "$48,920",
    trend: "+12.4%",
    up: true,
    bars: [40, 55, 38, 62, 48, 70, 84],
  },
  {
    label: "Operating Expenses",
    value: "$12,460",
    trend: "-3.1%",
    up: false,
    bars: [60, 52, 58, 44, 50, 41, 38],
  },
  {
    label: "Gross Profit",
    value: "$36,460",
    trend: "+8.7%",
    up: true,
    bars: [30, 44, 52, 49, 64, 72, 88],
  },
]

const REVENUE = [38, 64, 50, 78, 56, 90, 72, 84, 60, 96, 70, 82]
const MONTHS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"]

const DEALS = [
  { name: "Q3 Platform Renewal", company: "Amazon", amount: "$24,000", date: "12 Jun", owner: "AK", stage: "New" },
  { name: "Enterprise Onboarding", company: "Linear", amount: "$18,500", date: "09 Jun", owner: "MR", stage: "New" },
  { name: "Annual Team Seats", company: "Figma", amount: "$9,200", date: "05 Jun", owner: "JT", stage: "New" },
  { name: "API Integration", company: "Stripe", amount: "$31,750", date: "01 Jun", owner: "SL", stage: "New" },
]

function MiniBars({ bars, accent }: { bars: number[]; accent: boolean }) {
  return (
    <div className="flex h-8 items-end gap-1">
      {bars.map((h, i) => (
        <span
          key={i}
          className={accent ? "w-full bg-accent/80" : "w-full bg-ink/25"}
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  )
}

export function DashboardPreview() {
  return (
    <div className="overflow-hidden border border-ink bg-[#F9F9FA] text-ink shadow-[0_30px_80px_-20px_rgba(0,0,0,0.65)]">
      {/* Top bar */}
      <div className="flex items-center justify-between gap-3 border-b border-hair bg-white px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="grid size-6 place-items-center bg-accent">
            <span className="block size-1.5 bg-white" />
          </span>
          <span className="text-sm font-bold tracking-swiss">Taskora</span>
          <span className="label ml-2 hidden text-mute sm:inline">/ Overview</span>
        </div>
        <div className="flex items-center gap-2.5">
          <div className="hidden items-center gap-2 border border-hair bg-[#F9F9FA] px-3 py-1.5 sm:flex">
            <Search className="size-3.5 text-mute" />
            <span className="label text-mute">Search…</span>
          </div>
          <span className="grid size-8 place-items-center border border-hair bg-white">
            <Bell className="size-4 text-ink" />
          </span>
          <div className="flex -space-x-2">
            <span className="grid size-8 place-items-center border border-white bg-ink text-[10px] font-bold text-white">AK</span>
            <span className="grid size-8 place-items-center border border-white bg-accent text-[10px] font-bold text-white">MR</span>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar rail */}
        <nav className="flex w-12 flex-col items-center gap-1 border-r border-hair bg-white py-4 sm:w-14">
          {[Home, Users, BarChart3, Calendar, Settings].map((Icon, i) => (
            <span
              key={i}
              className={
                "grid size-9 place-items-center " +
                (i === 0 ? "bg-ink text-white" : "text-mute")
              }
            >
              <Icon className="size-4" />
            </span>
          ))}
        </nav>

        {/* Content */}
        <div className="min-w-0 flex-1 p-4 sm:p-5">
          {/* Stats cards */}
          <div className="grid grid-cols-1 gap-px bg-hair sm:grid-cols-3">
            {STATS.map((s, i) => (
              <div key={s.label} className="bg-white p-4">
                <p className="label text-mute">{s.label}</p>
                <p className="mt-2 text-xl font-bold tracking-swiss sm:text-2xl">{s.value}</p>
                <div className="mt-1 flex items-center gap-1">
                  {s.up ? (
                    <TrendingUp className="size-3.5 text-[#157347]" />
                  ) : (
                    <TrendingDown className="size-3.5 text-accent" />
                  )}
                  <span className={"label " + (s.up ? "text-[#157347]" : "text-accent")}>
                    {s.trend}
                  </span>
                </div>
                <div className="mt-3">
                  <MiniBars bars={s.bars} accent={i === 0} />
                </div>
              </div>
            ))}
          </div>

          {/* Revenue chart + side block */}
          <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
            <div className="border border-hair bg-white p-4 lg:col-span-2">
              <div className="flex items-center justify-between">
                <p className="label text-mute">Revenue · 2026</p>
                <span className="label text-ink">$284.6K</span>
              </div>
              <div className="mt-4 flex h-32 items-end gap-1.5">
                {REVENUE.map((h, i) => (
                  <div key={i} className="flex w-full flex-col items-center gap-1.5">
                    <span
                      className={
                        "w-full origin-bottom " +
                        (i === 9 ? "bg-accent" : "bg-ink/80")
                      }
                      style={{ height: `${h}%` }}
                    />
                    <span className="label text-[9px] text-mute">{MONTHS[i]}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-hair bg-ink p-4 text-white">
              <p className="label text-white/60">Active Tasks</p>
              <p className="mt-2 text-4xl font-extrabold tracking-swiss">128</p>
              <div className="mt-4 space-y-2.5">
                {[
                  ["Completed", 72],
                  ["In progress", 38],
                  ["Blocked", 18],
                ].map(([k, v]) => (
                  <div key={k as string}>
                    <div className="flex justify-between">
                      <span className="label text-white/60">{k}</span>
                      <span className="label text-white">{v}%</span>
                    </div>
                    <div className="mt-1 h-1 bg-white/15">
                      <span
                        className="block h-1 bg-accent"
                        style={{ width: `${v}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Deals table */}
          <div className="mt-4 overflow-x-auto border border-hair bg-white">
            <table className="w-full min-w-[560px] border-collapse text-left">
              <thead>
                <tr className="border-b border-hair">
                  {["Deal Name", "Company", "Amount", "Date", "Owner", "Stage"].map((h) => (
                    <th key={h} className="label px-4 py-3 text-mute">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {DEALS.map((d) => (
                  <tr key={d.name} className="border-b border-hair last:border-b-0">
                    <td className="px-4 py-3 text-[13px] font-semibold">{d.name}</td>
                    <td className="px-4 py-3">
                      <span className="flex items-center gap-2 text-[13px] text-ink-2">
                        <span className="grid size-5 place-items-center bg-ink text-[9px] font-bold text-white">
                          {d.company[0]}
                        </span>
                        {d.company}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono text-[13px] font-medium">{d.amount}</td>
                    <td className="px-4 py-3 font-mono text-[12px] text-mute">{d.date}</td>
                    <td className="px-4 py-3">
                      <span className="grid size-6 place-items-center bg-accent text-[9px] font-bold text-white">
                        {d.owner}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="label border border-ink px-2 py-1 text-ink">
                        {d.stage}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
