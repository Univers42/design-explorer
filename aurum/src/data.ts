export type Coin = {
  symbol: string
  name: string
  price: number
  change: number // 24h % change
  spark: number[]
  groups: ("trending" | "gainers" | "stable")[]
}

// Mock market data — deterministic so the build is reproducible.
export const coins: Coin[] = [
  {
    symbol: "BTC",
    name: "Bitcoin",
    price: 71284.42,
    change: 2.41,
    spark: [61, 62, 60, 63, 65, 64, 66, 68, 67, 69, 71, 70, 72],
    groups: ["trending"],
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    price: 3842.18,
    change: 3.92,
    spark: [33, 34, 33, 35, 36, 38, 37, 39, 41, 40, 42, 44, 45],
    groups: ["trending", "gainers"],
  },
  {
    symbol: "SOL",
    name: "Solana",
    price: 187.55,
    change: 8.14,
    spark: [120, 124, 122, 130, 138, 142, 150, 158, 162, 170, 178, 184, 188],
    groups: ["trending", "gainers"],
  },
  {
    symbol: "LINK",
    name: "Chainlink",
    price: 21.07,
    change: 6.28,
    spark: [15, 15.4, 15.2, 16, 16.8, 17.2, 18, 18.6, 19, 19.8, 20.4, 20.9, 21],
    groups: ["gainers"],
  },
  {
    symbol: "AVAX",
    name: "Avalanche",
    price: 42.31,
    change: -1.74,
    spark: [46, 45.5, 45.8, 45, 44.2, 44.6, 43.8, 43.2, 43.6, 43, 42.6, 42.2, 42.3],
    groups: ["trending"],
  },
  {
    symbol: "USDC",
    name: "USD Coin",
    price: 1.0,
    change: 0.01,
    spark: [1, 1, 0.999, 1.001, 1, 1, 0.999, 1, 1.001, 1, 1, 1, 1],
    groups: ["stable"],
  },
  {
    symbol: "USDT",
    name: "Tether",
    price: 0.999,
    change: -0.02,
    spark: [1, 1.001, 1, 0.999, 1, 1, 1.001, 1, 0.999, 1, 1, 0.999, 0.999],
    groups: ["stable"],
  },
  {
    symbol: "DAI",
    name: "Dai",
    price: 1.001,
    change: 0.03,
    spark: [0.999, 1, 1, 1.001, 1, 1, 1.001, 1.001, 1, 1.001, 1, 1.001, 1.001],
    groups: ["stable"],
  },
]

export type Stat = { value: string; label: string; sub?: string }

export const stats: Stat[] = [
  { value: "$4.2B", label: "Assets secured", sub: "across 1.2M accounts" },
  { value: "5.1%", label: "APY up to", sub: "on staked assets" },
  { value: "200+", label: "Assets supported", sub: "spot & staking" },
  { value: "99.99%", label: "Uptime", sub: "trailing 12 months" },
]

export type Tier = {
  name: string
  blurb: string
  monthly: number
  yearly: number
  highlight?: boolean
  fee: string
  features: string[]
  cta: string
}

export const tiers: Tier[] = [
  {
    name: "Starter",
    blurb: "Everything you need to begin investing.",
    monthly: 0,
    yearly: 0,
    fee: "0.50% / trade",
    cta: "Open free account",
    features: [
      "Spot trading, 200+ assets",
      "Auto-compounding staking",
      "Bank-grade 2FA & passkeys",
      "$250k FDIC pass-through on cash",
    ],
  },
  {
    name: "Pro",
    blurb: "Lower fees and advanced tooling for active investors.",
    monthly: 19,
    yearly: 190,
    highlight: true,
    fee: "0.10% / trade",
    cta: "Start 30-day trial",
    features: [
      "Everything in Starter",
      "Advanced charting & limit orders",
      "Priority withdrawals",
      "Portfolio tax reporting",
      "Dedicated support, 24/7",
    ],
  },
  {
    name: "Institutional",
    blurb: "Custody, OTC and compliance for desks and treasuries.",
    monthly: 0,
    yearly: 0,
    fee: "Custom",
    cta: "Contact sales",
    features: [
      "Everything in Pro",
      "Qualified custody (cold storage)",
      "OTC desk & deep liquidity",
      "SOC 2 reporting & audit logs",
      "SLA + named account team",
    ],
  },
]

export type Faq = { q: string; a: string }

export const faqs: Faq[] = [
  {
    q: "How are my assets kept safe?",
    a: "95% of assets are held in offline cold storage with multi-party computation signing. Hot wallets are insured, and we publish monthly Proof-of-Reserves attestations you can verify on-chain.",
  },
  {
    q: "What fees will I actually pay?",
    a: "Trading fees are shown in full before you confirm any order — 0.50% on Starter, 0.10% on Pro, custom on Institutional. There are no deposit fees and no hidden spreads. Network withdrawal fees are passed through at cost.",
  },
  {
    q: "Is Aurum regulated?",
    a: "Aurum operates under money-transmission licenses in supported regions and completes annual SOC 2 Type II and ISO 27001 audits. Cash balances are held with FDIC-insured partner banks.",
  },
  {
    q: "How fast are withdrawals?",
    a: "Crypto withdrawals typically settle within minutes once confirmed on-chain. Bank withdrawals settle same-day on business days, with priority processing for Pro and Institutional accounts.",
  },
  {
    q: "Which regions do you support?",
    a: "Aurum is available across the US, UK, EU and most of APAC. Available assets and yield products vary by jurisdiction to stay compliant with local regulation.",
  },
]
