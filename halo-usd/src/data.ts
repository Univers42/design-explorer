import type { LucideIcon } from "lucide-react"
import {
  Sparkles,
  ShieldCheck,
  Zap,
  Coins,
  Repeat,
  Globe2,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "Network", href: "#network" },
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "Rewards", href: "#rewards" },
  { label: "Help", href: "#faq" },
  { label: "News", href: "#join" },
]

export type Brand = {
  name: string
  style: React.CSSProperties
}

export const BRANDS: Brand[] = [
  {
    name: "Stripe",
    style: {
      fontFamily: "Georgia, serif",
      fontWeight: 700,
      letterSpacing: "-0.02em",
      fontSize: 15,
    },
  },
  {
    name: "Coinbase",
    style: {
      fontFamily: "Arial, sans-serif",
      fontWeight: 900,
      letterSpacing: "0.08em",
      fontSize: 13,
      textTransform: "uppercase",
    },
  },
  {
    name: "Uniswap",
    style: {
      fontFamily: "'Trebuchet MS', sans-serif",
      fontWeight: 600,
      letterSpacing: "0.01em",
      fontSize: 15,
      fontStyle: "italic",
    },
  },
  {
    name: "Aave",
    style: {
      fontFamily: "'Courier New', monospace",
      fontWeight: 700,
      letterSpacing: "0.12em",
      fontSize: 13,
      textTransform: "uppercase",
    },
  },
  {
    name: "Compound",
    style: {
      fontFamily: "Palatino, 'Book Antiqua', serif",
      fontWeight: 400,
      letterSpacing: "-0.01em",
      fontSize: 16,
    },
  },
  {
    name: "MakerDAO",
    style: {
      fontFamily: "Impact, 'Arial Narrow', sans-serif",
      fontWeight: 400,
      letterSpacing: "0.04em",
      fontSize: 14,
    },
  },
  {
    name: "Chainlink",
    style: {
      fontFamily: "Verdana, sans-serif",
      fontWeight: 700,
      letterSpacing: "-0.03em",
      fontSize: 13,
    },
  },
]

export type Feature = {
  icon: LucideIcon
  title: string
  body: string
}

export const FEATURES: Feature[] = [
  {
    icon: Coins,
    title: "Native passive yield",
    body: "Your balance earns the moment it lands. Rewards stream continuously from on-chain reserves — no staking, no lockups, no manual claims.",
  },
  {
    icon: ShieldCheck,
    title: "Fully reserved, on-chain proof",
    body: "Every Halo is backed 1:1 by short-dated treasuries and cash. Reserves are attested and verifiable on-chain in real time.",
  },
  {
    icon: Zap,
    title: "Instant, near-free transfers",
    body: "Move value globally in seconds for fractions of a cent. Settlement finality without the wires, the spreads, or the wait.",
  },
  {
    icon: Repeat,
    title: "Effortless DeFi connection",
    body: "One tap into the deepest liquidity venues — Uniswap, Aave, Compound — with routing that finds the best rate for you.",
  },
  {
    icon: Globe2,
    title: "Borderless by default",
    body: "Hold a dollar that works anywhere. No banking hours, no geography, no permission required to participate.",
  },
  {
    icon: Sparkles,
    title: "Designed to disappear",
    body: "The chain, the gas, the reserves — abstracted away. You just see a dollar that grows and moves the way money should.",
  },
]

export type Tier = {
  name: string
  apy: string
  blurb: string
  perks: string[]
  highlight?: boolean
  cta: string
}

export const TIERS: Tier[] = [
  {
    name: "Halo",
    apy: "4.8%",
    blurb: "The reward-powered dollar for everyone.",
    perks: [
      "Native streaming yield",
      "Unlimited instant transfers",
      "Self-custody wallet",
      "Real-time reserve proof",
    ],
    cta: "Open Wallet",
  },
  {
    name: "Halo Plus",
    apy: "6.2%",
    blurb: "Boosted rewards for active balances.",
    perks: [
      "Everything in Halo",
      "Boosted reward tier",
      "One-tap DeFi routing",
      "Priority settlement lane",
      "Auto-compounding vaults",
    ],
    highlight: true,
    cta: "Start earning",
  },
  {
    name: "Halo Treasury",
    apy: "Custom",
    blurb: "Programmable dollars for teams & DAOs.",
    perks: [
      "Multi-sig & policy controls",
      "Bulk payouts & payroll",
      "Reporting & attestations API",
      "Dedicated liquidity desk",
    ],
    cta: "Talk to us",
  },
]

export type Faq = { q: string; a: string }

export const FAQS: Faq[] = [
  {
    q: "How does USD Halo generate yield?",
    a: "Reserves backing Halo are held in short-dated U.S. Treasuries and cash equivalents. The yield those reserves produce is streamed back to holders continuously and automatically — there is nothing to stake or claim.",
  },
  {
    q: "Is Halo always redeemable 1:1 for USD?",
    a: "Yes. Every Halo is fully reserved and redeemable on demand for one U.S. dollar. Reserve composition is attested and published on-chain so anyone can verify backing in real time.",
  },
  {
    q: "Do I keep custody of my funds?",
    a: "Always. Halo is a self-custody digital dollar — your keys, your balance. We never take possession of your assets, and you can move them into any compatible wallet at any time.",
  },
  {
    q: "What does it cost to send Halo?",
    a: "Transfers settle in seconds for a fraction of a cent. There are no wire fees, no FX spreads, and no banking-hour delays — just final settlement, anywhere, anytime.",
  },
  {
    q: "Can I use Halo across DeFi?",
    a: "Effortlessly. Halo connects natively into leading venues like Uniswap, Aave, and Compound. Our in-app router finds the best available rate and executes in a single tap.",
  },
]
