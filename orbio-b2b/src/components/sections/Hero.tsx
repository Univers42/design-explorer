import { ArrowRight, Sparkles, ShieldCheck, TrendingUp, Users, FileText } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BookDemoDialog } from "@/components/BookDemoDialog"

const clients = ["Northwind", "Helio", "Atlas", "Vantage", "Lumen", "Forge"]

export function Hero() {
  const reduce = useReducedMotion()

  function scrollTo(href: string) {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-36">
      {/* background */}
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_72%)]" />
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-brand/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8">
        <div>
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="brand" className="mb-5 gap-1.5 px-3 py-1">
              <Sparkles className="size-3" />
              12 apps. One platform. One login.
            </Badge>
          </motion.div>

          <motion.h1
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="text-balance text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            Run your entire company on{" "}
            <span className="text-accent">one platform</span>.
          </motion.h1>

          <motion.p
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground"
          >
            CRM, Sales, Invoicing, Accounting, Inventory, HR and more — fully integrated and
            sharing one source of truth. Replace your tangle of tools with Orbio.
          </motion.p>

          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <Button variant="brand" size="lg" onClick={() => scrollTo("#pricing")}>
              Start free
              <ArrowRight className="size-4" />
            </Button>
            <BookDemoDialog>
              <Button variant="outline" size="lg">
                Book a demo
              </Button>
            </BookDemoDialog>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mt-4 flex items-center gap-2 text-sm text-muted-foreground"
          >
            <ShieldCheck className="size-4 text-success" />
            Free for 5 users · No credit card · SOC 2 &amp; GDPR
          </motion.p>

          {/* Trust bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-10"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Trusted by 14,000+ teams worldwide
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-7 gap-y-3">
              {clients.map((c) => (
                <span
                  key={c}
                  className="text-lg font-bold tracking-tight text-foreground/35 transition-colors hover:text-foreground/60"
                >
                  {c}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Dashboard mockup */}
        <DashboardMockup reduce={Boolean(reduce)} />
      </div>
    </section>
  )
}

function DashboardMockup({ reduce }: { reduce: boolean }) {
  return (
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 30, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      <div className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-tr from-brand/15 to-transparent blur-2xl" />
      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-lift)]">
        {/* window chrome */}
        <div className="flex items-center gap-2 border-b border-border bg-muted/60 px-4 py-3">
          <span className="size-3 rounded-full bg-[#f87171]" />
          <span className="size-3 rounded-full bg-[#fbbf24]" />
          <span className="size-3 rounded-full bg-[#34d399]" />
          <span className="ml-3 text-xs font-medium text-muted-foreground">
            app.orbio.com / dashboard
          </span>
        </div>

        <div className="grid grid-cols-[64px_1fr] sm:grid-cols-[180px_1fr]">
          {/* sidebar */}
          <aside className="hidden flex-col gap-1 border-r border-border bg-background/60 p-3 sm:flex">
            {[
              { icon: TrendingUp, label: "Sales", active: true },
              { icon: Users, label: "CRM" },
              { icon: FileText, label: "Invoices" },
            ].map((item) => (
              <div
                key={item.label}
                className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium ${
                  item.active ? "bg-brand-soft text-brand-strong" : "text-muted-foreground"
                }`}
              >
                <item.icon className="size-4" />
                {item.label}
              </div>
            ))}
            <div className="mt-1 space-y-1.5 px-2 pt-2">
              {["Projects", "Inventory", "HR"].map((l) => (
                <div key={l} className="h-2 w-full rounded bg-muted" />
              ))}
            </div>
          </aside>
          <aside className="flex flex-col items-center gap-3 border-r border-border bg-background/60 p-3 sm:hidden">
            {[TrendingUp, Users, FileText].map((Icon, i) => (
              <div
                key={i}
                className={`flex size-9 items-center justify-center rounded-lg ${
                  i === 0 ? "bg-brand-soft text-brand-strong" : "text-muted-foreground"
                }`}
              >
                <Icon className="size-4" />
              </div>
            ))}
          </aside>

          {/* main */}
          <div className="space-y-4 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-foreground">Revenue overview</p>
                <p className="text-xs text-muted-foreground">Last 30 days</p>
              </div>
              <Badge variant="success" className="gap-1">
                <TrendingUp className="size-3" />
                +18.2%
              </Badge>
            </div>

            {/* stat cards */}
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: "MRR", value: "$248k" },
                { label: "Deals", value: "1,204" },
                { label: "Churn", value: "1.2%" },
              ].map((s) => (
                <div key={s.label} className="rounded-lg border border-border bg-background/60 p-2.5">
                  <p className="text-[10px] font-medium text-muted-foreground">{s.label}</p>
                  <p className="text-sm font-bold tabular-nums text-foreground">{s.value}</p>
                </div>
              ))}
            </div>

            {/* chart */}
            <div className="rounded-lg border border-border bg-background/60 p-3">
              <svg viewBox="0 0 320 110" className="h-28 w-full" role="img" aria-label="Revenue trend chart">
                <defs>
                  <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0369A1" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#0369A1" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {[20, 50, 80].map((y) => (
                  <line key={y} x1="0" y1={y} x2="320" y2={y} stroke="#e2e8f0" strokeWidth="1" />
                ))}
                <motion.path
                  d="M0,86 L45,72 L90,78 L135,52 L180,58 L225,34 L270,40 L320,16 L320,110 L0,110 Z"
                  fill="url(#area)"
                  initial={reduce ? { opacity: 1 } : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.9 }}
                />
                <motion.path
                  d="M0,86 L45,72 L90,78 L135,52 L180,58 L225,34 L270,40 L320,16"
                  fill="none"
                  stroke="#0369A1"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.1, delay: 0.5, ease: "easeInOut" }}
                />
              </svg>
            </div>

            {/* pipeline rows */}
            <div className="space-y-2">
              {[
                { name: "Acme Corp", amt: "$42,000", w: "88%" },
                { name: "Globex Ltd", amt: "$28,500", w: "62%" },
                { name: "Initech", amt: "$15,200", w: "40%" },
              ].map((row, i) => (
                <div key={row.name} className="flex items-center gap-3">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-brand-soft text-[10px] font-bold text-brand-strong">
                    {row.name.slice(0, 2).toUpperCase()}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="truncate font-medium text-foreground">{row.name}</span>
                      <span className="font-semibold tabular-nums text-foreground">{row.amt}</span>
                    </div>
                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                      <motion.div
                        className="h-full rounded-full bg-accent"
                        initial={reduce ? { width: row.w } : { width: 0 }}
                        animate={{ width: row.w }}
                        transition={{ duration: 0.8, delay: 0.7 + i * 0.12 }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* floating chip */}
      <motion.div
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1.1 }}
        className="absolute -bottom-5 -left-4 hidden items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 shadow-[var(--shadow-lift)] sm:flex"
      >
        <span className="flex size-8 items-center justify-center rounded-lg bg-success/10">
          <FileText className="size-4 text-success" />
        </span>
        <div>
          <p className="text-xs font-bold text-foreground">Invoice paid</p>
          <p className="text-[10px] text-muted-foreground">Auto-reconciled · 2m ago</p>
        </div>
      </motion.div>
    </motion.div>
  )
}
