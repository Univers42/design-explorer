export type Status = "green" | "yellow" | "red"

export const statusMeta: Record<
  Status,
  { label: string; color: string; soft: string; dot: string }
> = {
  green: {
    label: "Healthy",
    color: "var(--color-status-green)",
    soft: "var(--color-status-green-soft)",
    dot: "#16a34a",
  },
  yellow: {
    label: "Watch",
    color: "var(--color-status-yellow)",
    soft: "var(--color-status-yellow-soft)",
    dot: "#d97706",
  },
  red: {
    label: "Alert",
    color: "var(--color-status-red)",
    soft: "var(--color-status-red-soft)",
    dot: "#dc2626",
  },
}

export type Kpi = {
  label: string
  value: number
  decimals?: number
  prefix?: string
  suffix?: string
  deltaPct: number
  status: Status
  spark: number[]
  note: string
}

export const kpis: Kpi[] = [
  {
    label: "Floor Price",
    value: 4.82,
    decimals: 2,
    suffix: " ETH",
    deltaPct: 12.4,
    status: "green",
    spark: [3.1, 3.4, 3.2, 3.8, 4.0, 3.9, 4.3, 4.6, 4.5, 4.82],
    note: "vs. 4.29 ETH last 7d",
  },
  {
    label: "24h Volume",
    value: 1284,
    decimals: 0,
    suffix: " ETH",
    deltaPct: 31.7,
    status: "green",
    spark: [620, 540, 710, 690, 880, 940, 1020, 1110, 1190, 1284],
    note: "1,284 ETH across 214 trades",
  },
  {
    label: "Unique Holders",
    value: 6940,
    decimals: 0,
    prefix: "",
    suffix: "",
    deltaPct: 4.1,
    status: "yellow",
    spark: [6610, 6650, 6700, 6720, 6760, 6790, 6810, 6870, 6905, 6940],
    note: "68.7% of supply held >30d",
  },
  {
    label: "Mint Progress",
    value: 92.3,
    decimals: 1,
    suffix: "%",
    deltaPct: -2.0,
    status: "red",
    spark: [40, 52, 61, 70, 76, 81, 85, 88, 90, 92.3],
    note: "9,230 / 10,000 minted — closing soon",
  },
]

export type Tier = {
  name: string
  tag: string
  rarity: string
  supply: string
  price: string
  status: Status
  metrics: { label: string; value: string }[]
  spark: number[]
  featured?: boolean
}

export const tiers: Tier[] = [
  {
    name: "Orbital Drift",
    tag: "Core",
    rarity: "Common · 62%",
    supply: "6,200 / 10,000",
    price: "4.82 ETH",
    status: "green",
    metrics: [
      { label: "7d floor Δ", value: "+12.4%" },
      { label: "Listed", value: "3.1%" },
      { label: "Owners", value: "4,310" },
    ],
    spark: [3.2, 3.5, 3.4, 3.9, 4.1, 4.3, 4.5, 4.82],
  },
  {
    name: "Deep Field",
    tag: "Rare",
    rarity: "Rare · 31%",
    supply: "3,100 / 10,000",
    price: "11.4 ETH",
    status: "green",
    featured: true,
    metrics: [
      { label: "7d floor Δ", value: "+19.8%" },
      { label: "Listed", value: "1.9%" },
      { label: "Owners", value: "2,180" },
    ],
    spark: [7.2, 7.9, 8.4, 9.1, 9.8, 10.4, 10.9, 11.4],
  },
  {
    name: "Singularity",
    tag: "Mythic",
    rarity: "Legendary · 7%",
    supply: "700 / 10,000",
    price: "48.0 ETH",
    status: "yellow",
    metrics: [
      { label: "7d floor Δ", value: "+6.2%" },
      { label: "Listed", value: "0.8%" },
      { label: "Owners", value: "452" },
    ],
    spark: [38, 40, 41, 43, 44, 45, 46, 48],
  },
]

export const segments = [
  { label: "Diamond hands (>180d)", pct: 41, status: "green" as Status },
  { label: "Active traders (<30d)", pct: 34, status: "yellow" as Status },
  { label: "New this week", pct: 18, status: "green" as Status },
  { label: "At-risk / listed", pct: 7, status: "red" as Status },
]

export const ticker = [
  "FLOOR 4.82 ETH ▲ 12.4%",
  "VOL/24H 1,284 ETH ▲ 31.7%",
  "HOLDERS 6,940 ▲ 4.1%",
  "MINT 92.3% ▼ 2.0%",
  "MKT CAP 48,200 ETH ▲ 9.6%",
  "AVG HOLD 71d",
  "LISTED 2.4%",
  "ROYALTIES 5.0%",
  "TOP SALE 96 ETH",
]

export const milestones = [
  { q: "Q1 — Genesis", status: "green" as Status, label: "Shipped", text: "Genesis 10K minted, on-chain provenance + rarity index live." },
  { q: "Q2 — Holder OS", status: "green" as Status, label: "Shipped", text: "Holder dashboard, staking yields and DAO snapshot voting." },
  { q: "Q3 — Marketplace", status: "yellow" as Status, label: "In progress", text: "Native zero-fee marketplace + cross-chain bridge to Base." },
  { q: "Q4 — Beyond Earth", status: "red" as Status, label: "Queued", text: "Physical-digital twin drop and satellite-imaging collab." },
]

export const faqs = [
  {
    q: "What exactly is the Orbis dashboard?",
    a: "Orbis turns a 10,000-piece NFT collection into an executive-grade intelligence view: floor, volume, holder health and mint progress, all summarised at a glance with trend sparklines and traffic-light status.",
  },
  {
    q: "How is collection health scored?",
    a: "Each KPI carries a traffic-light status — green (healthy), yellow (watch), red (alert) — derived from 7-day momentum, liquidity depth and holder concentration. The composite score updates every block.",
  },
  {
    q: "Where does the data come from?",
    a: "On-chain events are indexed in real time, then aggregated into the high-level summary cards you see here. No detail-overload — just the five numbers a decision-maker needs.",
  },
  {
    q: "Can I mint directly from this page?",
    a: "Yes. Mint is currently 92.3% complete. Connect a wallet from the command bar, choose a tier, and confirm — gas and royalties are shown before you sign.",
  },
  {
    q: "Is there an enterprise / treasury view?",
    a: "Request access below. Treasury accounts unlock cohort analytics, CSV/print export, and a board-ready one-page summary refreshed daily.",
  },
]
