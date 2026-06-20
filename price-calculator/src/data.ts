export type ServiceType = "design" | "development" | "both"
export type Timeline = "regular" | "fast" | "rush"

export interface CalcState {
  serviceType: ServiceType
  pages: number
  needContent: boolean
  needSEO: boolean
  timeline: Timeline
}

const SERVICE_BASE: Record<ServiceType, { base: number; perPage: number }> = {
  design: { base: 399, perPage: 100 },
  development: { base: 199, perPage: 100 },
  both: { base: 499, perPage: 200 },
}

export function calculatePrice(s: CalcState): number {
  const { base, perPage } = SERVICE_BASE[s.serviceType]
  let total = Math.max(base, base + (s.pages - 1) * perPage)
  if (s.needContent) total += s.pages * 50
  if (s.needSEO) total += s.pages * 50
  if (s.timeline === "rush") total += s.pages * 100
  if (s.timeline === "fast") total += s.pages * 25
  return total
}

export function calculateAgencyCost(s: CalcState): number {
  const perPage = s.serviceType === "both" ? 1000 : 400
  return 8000 + (s.pages - 1) * perPage
}

export function calculateFreelancerCost(s: CalcState): number {
  const perPage = s.serviceType === "both" ? 500 : 200
  return 3000 + (s.pages - 1) * perPage
}

export const money = (n: number) => "$" + Math.round(n).toLocaleString("en-US")

export const navLinks = [
  { label: "Calculator", href: "#calculator" },
  { label: "Process", href: "#process" },
  { label: "Work", href: "#work" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export const stats = [
  { num: "240+", label: "Projects shipped" },
  { num: "11", label: "Day average build" },
  { num: "0", label: "Hidden fees" },
  { num: "98%", label: "Repeat clients" },
]

export const principles = [
  {
    index: "01",
    title: "One price, calculated.",
    body: "No discovery calls to learn a number. Move the inputs, read the figure. The estimate you see is the estimate you pay.",
  },
  {
    index: "02",
    title: "Fixed scope, fixed cost.",
    body: "Pages, services and timeline define the price deterministically. Change an input, watch the number respond — no negotiation theatre.",
  },
  {
    index: "03",
    title: "Time is a line item.",
    body: "Need it in seven days? That has a price, and we show it. Regular pace costs nothing extra. You decide the trade.",
  },
  {
    index: "04",
    title: "Built like a system.",
    body: "Every project runs on a modular grid, a typographic scale and a component library. Predictable inputs, predictable output.",
  },
]

export const process = [
  {
    step: "A",
    title: "Calculate",
    body: "Configure service, pages, add-ons and timeline. Your estimate updates instantly and locks the moment you submit.",
  },
  {
    step: "B",
    title: "Confirm",
    body: "We send a one-page scope sheet matching the estimate to the cent. You sign, we start. No revised invoices.",
  },
  {
    step: "C",
    title: "Construct",
    body: "Design and build run on the same grid system. You review at fixed checkpoints, never chase a moving target.",
  },
  {
    step: "D",
    title: "Commit",
    body: "We ship on the agreed date, hand over source files, and stay on for a fixed-fee retainer if you want one.",
  },
]

export const work = [
  { id: "01", name: "Meridian", kind: "Marketing site", pages: "9 pages", days: "12 days" },
  { id: "02", name: "Caesura", kind: "Brand + web", pages: "14 pages", days: "18 days" },
  { id: "03", name: "Lineform", kind: "Product site", pages: "6 pages", days: "8 days" },
  { id: "04", name: "Norm&Co", kind: "Design only", pages: "11 pages", days: "9 days" },
]

export const faqs = [
  {
    q: "Is the calculator estimate the final price?",
    a: "Yes. The figure produced by the calculator becomes the contracted price for the scope you configured. If the scope does not change, neither does the number.",
  },
  {
    q: "What happens if I need extra pages mid-project?",
    a: "We add them at the same per-page rate shown in the calculator and update a single line on your scope sheet. Transparent, deterministic, no surprise totals.",
  },
  {
    q: "Why is your price lower than an agency?",
    a: "We run a tight component system and a fixed process instead of billable-hour overhead. The calculator simply exposes that efficiency as a real number.",
  },
  {
    q: "Do design-only or development-only projects work?",
    a: "Absolutely. Choose Only Design or Only Development in the calculator and the base rate and per-page cost adjust to match that narrower scope.",
  },
  {
    q: "How fast can you really go?",
    a: "Seven days is the floor for a rush build, priced accordingly. Most projects land at our eleven-day average. Regular pace adds nothing to the estimate.",
  },
]
