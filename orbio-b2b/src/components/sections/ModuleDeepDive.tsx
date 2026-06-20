import { Check } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Reveal } from "@/components/Reveal"

type Module = {
  id: string
  label: string
  title: string
  desc: string
  benefits: string[]
  mock: React.ReactNode
}

export function ModuleDeepDive() {
  const mods: Module[] = [
    {
      id: "projects",
      label: "Projects",
      title: "Ship work with a kanban that bills itself",
      desc: "Plan, assign and track every task. Log time on cards and turn it into client invoices in one click.",
      benefits: [
        "Drag-and-drop kanban, list and Gantt views",
        "Time tracking that flows straight to Invoicing",
        "Workload balancing across your whole team",
        "Automations: move, notify, escalate",
      ],
      mock: <KanbanMock />,
    },
    {
      id: "invoicing",
      label: "Invoicing",
      title: "Get paid 2× faster, on autopilot",
      desc: "Branded invoices, automatic dunning and online payments. Every payment reconciles itself in Accounting.",
      benefits: [
        "Recurring invoices & subscriptions",
        "Automatic payment reminders",
        "Stripe, card and bank transfer built in",
        "Real-time sync to your ledger",
      ],
      mock: <InvoiceMock />,
    },
    {
      id: "inventory",
      label: "Inventory",
      title: "Know exactly what you have, everywhere",
      desc: "Multi-warehouse stock with barcode scanning, smart reordering and live valuation across locations.",
      benefits: [
        "Real-time stock across warehouses",
        "Reordering rules & low-stock alerts",
        "Barcode & lot/serial tracking",
        "Live inventory valuation",
      ],
      mock: <InventoryMock />,
    },
    {
      id: "crm",
      label: "CRM",
      title: "A pipeline your sales team will actually use",
      desc: "See every lead, activity and forecast in one view. Quotes become orders without leaving the deal.",
      benefits: [
        "Visual drag-and-drop pipeline",
        "Lead scoring & activity timeline",
        "Quote-to-order in one click",
        "Forecasting & win-rate analytics",
      ],
      mock: <CrmMock />,
    },
  ]

  return (
    <section id="modules" className="border-t border-border bg-muted/40 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Badge variant="brand" className="mb-4">Deep dive</Badge>
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            See how each app works
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Switch between modules to explore the features your team uses every day.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <Tabs defaultValue="projects" className="gap-8">
            <TabsList className="mx-auto flex h-auto w-full max-w-xl flex-wrap justify-center gap-1 p-1.5">
              {mods.map((m) => (
                <TabsTrigger key={m.id} value={m.id} className="px-4 py-2">
                  {m.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {mods.map((m) => (
              <TabsContent key={m.id} value={m.id} className="focus-visible:outline-none">
                <div className="grid items-center gap-10 lg:grid-cols-2">
                  <div>
                    <h3 className="text-2xl font-bold tracking-tight text-foreground">{m.title}</h3>
                    <p className="mt-3 text-muted-foreground">{m.desc}</p>
                    <ul className="mt-6 space-y-3">
                      {m.benefits.map((b) => (
                        <li key={b} className="flex items-start gap-3">
                          <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-success/10">
                            <Check className="size-3.5 text-success" />
                          </span>
                          <span className="text-[0.95rem] text-foreground/90">{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="order-first lg:order-last">{m.mock}</div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </Reveal>
      </div>
    </section>
  )
}

function MockShell({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-lift)]">
      <div className="flex items-center gap-2 border-b border-border bg-muted/60 px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-[#f87171]" />
        <span className="size-2.5 rounded-full bg-[#fbbf24]" />
        <span className="size-2.5 rounded-full bg-[#34d399]" />
        <span className="ml-2 text-xs font-medium text-muted-foreground">{title}</span>
      </div>
      <div className="p-4">{children}</div>
    </div>
  )
}

function KanbanMock() {
  const cols = [
    { name: "To do", tone: "bg-slate-400", cards: ["Brand audit", "Sitemap draft"] },
    { name: "In progress", tone: "bg-accent", cards: ["Homepage UI", "API contracts"] },
    { name: "Done", tone: "bg-success", cards: ["Kickoff call"] },
  ]
  return (
    <MockShell title="Projects · Website relaunch">
      <div className="grid grid-cols-3 gap-3">
        {cols.map((c) => (
          <div key={c.name} className="rounded-lg bg-muted/60 p-2.5">
            <div className="mb-2 flex items-center gap-1.5">
              <span className={`size-2 rounded-full ${c.tone}`} />
              <span className="text-xs font-semibold text-foreground">{c.name}</span>
            </div>
            <div className="space-y-2">
              {c.cards.map((card) => (
                <div key={card} className="rounded-md border border-border bg-card p-2.5 shadow-sm">
                  <p className="text-xs font-medium text-foreground">{card}</p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="h-1.5 w-10 rounded bg-muted" />
                    <span className="size-5 rounded-full bg-brand-soft text-[9px] font-bold leading-5 text-center text-brand-strong">
                      {card.slice(0, 1)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </MockShell>
  )
}

function InvoiceMock() {
  const lines = [
    { item: "Platform license · annual", qty: "12", amt: "$3,840" },
    { item: "Onboarding & migration", qty: "1", amt: "$1,200" },
    { item: "Premium support", qty: "12", amt: "$960" },
  ]
  return (
    <MockShell title="Invoicing · INV-2048">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-bold text-foreground">Invoice INV-2048</p>
          <p className="text-xs text-muted-foreground">Acme Corp · Due Jul 12</p>
        </div>
        <Badge variant="success">Paid</Badge>
      </div>
      <div className="mt-4 overflow-hidden rounded-lg border border-border">
        <div className="grid grid-cols-[1fr_auto_auto] gap-3 bg-muted/60 px-3 py-2 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
          <span>Item</span>
          <span className="text-right">Qty</span>
          <span className="text-right">Amount</span>
        </div>
        {lines.map((l) => (
          <div
            key={l.item}
            className="grid grid-cols-[1fr_auto_auto] gap-3 border-t border-border px-3 py-2 text-xs"
          >
            <span className="text-foreground">{l.item}</span>
            <span className="text-right tabular-nums text-muted-foreground">{l.qty}</span>
            <span className="text-right font-semibold tabular-nums text-foreground">{l.amt}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between rounded-lg bg-brand-soft px-3 py-2.5">
        <span className="text-xs font-semibold text-brand-strong">Total</span>
        <span className="text-base font-extrabold tabular-nums text-brand-strong">$6,000.00</span>
      </div>
    </MockShell>
  )
}

function InventoryMock() {
  const rows = [
    { sku: "ORB-1001", name: "Desk lamp", stock: 248, status: "ok" },
    { sku: "ORB-1042", name: "USB-C hub", stock: 36, status: "low" },
    { sku: "ORB-1107", name: "Monitor arm", stock: 512, status: "ok" },
    { sku: "ORB-1190", name: "Cable kit", stock: 0, status: "out" },
  ]
  const tone: Record<string, string> = {
    ok: "bg-success/10 text-success",
    low: "bg-amber-100 text-amber-700",
    out: "bg-destructive/10 text-destructive",
  }
  const label: Record<string, string> = { ok: "In stock", low: "Low", out: "Reorder" }
  return (
    <MockShell title="Inventory · Main warehouse">
      <div className="overflow-hidden rounded-lg border border-border">
        <div className="grid grid-cols-[1fr_auto_auto] gap-3 bg-muted/60 px-3 py-2 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
          <span>Product</span>
          <span className="text-right">On hand</span>
          <span className="text-right">Status</span>
        </div>
        {rows.map((r) => (
          <div
            key={r.sku}
            className="grid grid-cols-[1fr_auto_auto] items-center gap-3 border-t border-border px-3 py-2.5 text-xs"
          >
            <span>
              <span className="block font-medium text-foreground">{r.name}</span>
              <span className="block text-[10px] text-muted-foreground">{r.sku}</span>
            </span>
            <span className="text-right font-semibold tabular-nums text-foreground">{r.stock}</span>
            <span className="flex justify-end">
              <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${tone[r.status]}`}>
                {label[r.status]}
              </span>
            </span>
          </div>
        ))}
      </div>
    </MockShell>
  )
}

function CrmMock() {
  const stages = [
    { name: "Qualified", deals: 2, value: "$54k" },
    { name: "Proposal", deals: 3, value: "$120k" },
    { name: "Won", deals: 1, value: "$42k" },
  ]
  return (
    <MockShell title="CRM · Q3 pipeline">
      <div className="grid grid-cols-3 gap-3">
        {stages.map((s, i) => (
          <div key={s.name} className="rounded-lg bg-muted/60 p-2.5">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
              {s.name}
            </p>
            <p className="mt-1 text-sm font-bold text-foreground">{s.value}</p>
            <p className="text-[10px] text-muted-foreground">{s.deals} deals</p>
            <div className="mt-2 space-y-1.5">
              {Array.from({ length: s.deals }).map((_, j) => (
                <div
                  key={j}
                  className="flex items-center gap-1.5 rounded-md border border-border bg-card p-1.5"
                >
                  <span className="size-4 rounded bg-brand-soft" />
                  <span className="h-1.5 flex-1 rounded bg-muted" />
                </div>
              ))}
            </div>
            <div className={`mt-2 h-1 w-full rounded-full ${i === 2 ? "bg-success" : "bg-accent"}`} />
          </div>
        ))}
      </div>
    </MockShell>
  )
}
