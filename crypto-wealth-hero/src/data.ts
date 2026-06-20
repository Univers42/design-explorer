import {
  Wallet,
  TrendingUp,
  ShieldCheck,
  Coins,
  Repeat,
  BarChart3,
  Bitcoin,
  type LucideIcon,
} from "lucide-react"

export const nav = [
  { label: "Markets", href: "#markets" },
  { label: "Features", href: "#features" },
  { label: "Earn", href: "#earn" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export type Asset = {
  symbol: string
  name: string
  price: string
  change: string
  up: boolean
  color: string
}

export const assets: Asset[] = [
  { symbol: "BTC", name: "Bitcoin", price: "$71,204", change: "+4.2%", up: true, color: "var(--color-amber)" },
  { symbol: "ETH", name: "Ethereum", price: "$3,948", change: "+2.8%", up: true, color: "var(--color-violet)" },
  { symbol: "SOL", name: "Solana", price: "$182.40", change: "-1.1%", up: false, color: "var(--color-emerald)" },
  { symbol: "USDC", name: "USD Coin", price: "$1.00", change: "+0.0%", up: true, color: "var(--color-blue)" },
  { symbol: "AVAX", name: "Avalanche", price: "$41.06", change: "+6.7%", up: true, color: "var(--color-coral)" },
]

export const ticker = [
  "BTC +4.2%",
  "ETH +2.8%",
  "SOL -1.1%",
  "AVAX +6.7%",
  "USDC 0.0%",
  "DOT +3.4%",
  "MATIC +1.9%",
  "LINK +5.0%",
  "ADA +2.2%",
]

export type Feature = {
  icon: LucideIcon
  title: string
  body: string
  bg: string
  fg: string
}

export const features: Feature[] = [
  {
    icon: Wallet,
    title: "One flat wallet",
    body: "Hold Bitcoin, Ethereum and 200+ assets in a single, honest balance. No nested menus, no surprises.",
    bg: "var(--color-blue)",
    fg: "#ffffff",
  },
  {
    icon: ShieldCheck,
    title: "Cold-stored & insured",
    body: "98% of assets in audited cold storage with $250M of coverage. Your keys, our hardened vaults.",
    bg: "var(--color-amber)",
    fg: "var(--color-ink)",
  },
  {
    icon: Repeat,
    title: "Auto-buy on schedule",
    body: "Dollar-cost average daily, weekly or monthly. Set it once and let the numbers compound.",
    bg: "var(--color-emerald)",
    fg: "var(--color-ink)",
  },
  {
    icon: BarChart3,
    title: "Numbers, not noise",
    body: "Flat, readable charts. Real cost basis, real gains, real fees printed in bold. Nothing hidden.",
    bg: "var(--color-violet)",
    fg: "#ffffff",
  },
]

export type Step = {
  n: string
  title: string
  body: string
  icon: LucideIcon
}

export const steps: Step[] = [
  { n: "01", title: "Open an account", body: "Verify in under 3 minutes. No paperwork, no waiting room.", icon: Bitcoin },
  { n: "02", title: "Fund your wallet", body: "Bank transfer, card or crypto deposit. Zero deposit fees, always.", icon: Wallet },
  { n: "03", title: "Buy & grow", body: "Pick assets, set auto-buys, and watch your stack stack up.", icon: TrendingUp },
]

export type Tier = {
  name: string
  price: string
  per: string
  tagline: string
  features: string[]
  cta: string
  variant: "outline" | "default" | "amber"
  featured: boolean
  accent: string
}

export const tiers: Tier[] = [
  {
    name: "Starter",
    price: "$0",
    per: "/forever",
    tagline: "Everything to start stacking.",
    features: ["Buy 200+ assets", "0.5% flat trade fee", "Basic price alerts", "Mobile + web wallet"],
    cta: "Start free",
    variant: "outline",
    featured: false,
    accent: "var(--color-emerald)",
  },
  {
    name: "Wealth",
    price: "$12",
    per: "/month",
    tagline: "For serious compounders.",
    features: [
      "0.1% flat trade fee",
      "Automated DCA engine",
      "Staking up to 9% APY",
      "Tax & cost-basis exports",
      "Priority support",
    ],
    cta: "Get Wealth",
    variant: "amber",
    featured: true,
    accent: "var(--color-amber)",
  },
  {
    name: "Private",
    price: "$49",
    per: "/month",
    tagline: "Desk-grade tooling.",
    features: ["0% maker fee", "OTC large orders", "Dedicated manager", "API & webhooks", "Multi-sig vaults"],
    cta: "Talk to us",
    variant: "default",
    featured: false,
    accent: "var(--color-violet)",
  },
]

export const stats = [
  { value: "$8.4B", label: "Assets secured" },
  { value: "2.1M", label: "Wallets opened" },
  { value: "200+", label: "Listed assets" },
  { value: "0.1%", label: "Flat trade fee" },
]

export const faqs = [
  {
    q: "Is Coinflat actually fee-flat?",
    a: "Yes. We print one flat percentage per trade and zero deposit fees. No spread games, no hidden order-book markup. The number you see is the number you pay.",
  },
  {
    q: "How are my assets protected?",
    a: "98% of customer assets sit in audited, geographically distributed cold storage, backed by a $250M insurance policy. Hot wallets are multi-sig and rate-limited.",
  },
  {
    q: "Can I automate my buys?",
    a: "Set a recurring buy in seconds — daily, weekly or monthly — across any asset. Our DCA engine executes at flat fees and shows your average cost basis live.",
  },
  {
    q: "Which assets can I hold?",
    a: "Bitcoin, Ethereum, Solana, stablecoins and 200+ vetted tokens. Every listing passes a public risk review before it goes live.",
  },
  {
    q: "Do you support staking?",
    a: "Yes — earn up to 9% APY on supported assets. Rewards are paid on-chain, shown in flat numbers, and you can unstake any time.",
  },
]

export const coins: { Icon: LucideIcon; label: string }[] = [
  { Icon: Bitcoin, label: "BTC" },
  { Icon: Coins, label: "ETH" },
  { Icon: Coins, label: "SOL" },
  { Icon: Coins, label: "USDC" },
]
