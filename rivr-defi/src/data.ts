import {
  Layers,
  Waves,
  Lock,
  Gauge,
  Network,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "Ecosystem", href: "#features" },
  { label: "Economics", href: "#metrics" },
  { label: "Developers", href: "#protocol" },
  { label: "Governance", href: "#pricing" },
] as const

export const METRICS: { value: string; label: string; sub: string }[] = [
  { value: "$2.4B", label: "Total Value Locked", sub: "across 14 smart vaults" },
  { value: "8.5%", label: "Average Realized Yield", sub: "30d trailing, net APY" },
  { value: "140K+", label: "Active Participants", sub: "wallets streaming" },
  { value: "< 2s", label: "Finality Engine", sub: "deterministic settlement" },
]

export type Feature = {
  icon: LucideIcon
  title: string
  body: string
  tag: string
  accent: "cyan" | "magenta" | "lime" | "violet"
}

export const FEATURES: Feature[] = [
  {
    icon: Waves,
    title: "Unlock the liquidity of your staked assets",
    body: "Fluid Asset Streams keep capital working while it stays staked. Borrow against live positions and re-route yield in real time with zero unbonding lag.",
    tag: "STREAM_01",
    accent: "cyan",
  },
  {
    icon: Layers,
    title: "Smart Vaults that route to the best venue",
    body: "Autonomous strategy contracts rebalance across DEX liquidity and lending markets every block, compounding into the deepest pools.",
    tag: "VAULT_02",
    accent: "magenta",
  },
  {
    icon: Gauge,
    title: "Sub-2s deterministic finality",
    body: "The RIVR finality engine settles trades with cryptographic certainty in under two seconds — no probabilistic confirmations.",
    tag: "CORE_03",
    accent: "lime",
  },
  {
    icon: Network,
    title: "Cross-chain message bus",
    body: "Move collateral and signals across 9 chains through a single audited bridge with optimistic + zk fraud proofs.",
    tag: "MESH_04",
    accent: "violet",
  },
  {
    icon: ShieldCheck,
    title: "Formally verified contracts",
    body: "Every core module ships with machine-checked proofs and continuous on-chain monitoring by the Sentinel guard set.",
    tag: "GUARD_05",
    accent: "cyan",
  },
  {
    icon: Lock,
    title: "Non-custodial by design",
    body: "Keys never leave your wallet. RIVR routes intents, never funds — you stay sovereign over every position, always.",
    tag: "KEYS_06",
    accent: "magenta",
  },
]

export const TIERS = [
  {
    name: "STREAMER",
    price: "0%",
    cadence: "protocol fee",
    desc: "Self-custody staking and streaming for individuals.",
    cta: "Connect Wallet",
    featured: false,
    perks: [
      "Stake RIVR + LSTs",
      "Open Fluid Streams",
      "Basic Smart Vaults",
      "Community governance",
    ],
  },
  {
    name: "OPERATOR",
    price: "0.08%",
    cadence: "per stream / mo",
    desc: "Pro routing, priority finality lane and analytics.",
    cta: "Launch Operator",
    featured: true,
    perks: [
      "Priority finality lane",
      "All Smart Vault strategies",
      "Cross-chain message bus",
      "Realtime PnL + risk HUD",
      "MEV-shielded execution",
    ],
  },
  {
    name: "PROTOCOL",
    price: "Custom",
    cadence: "enterprise",
    desc: "Embed RIVR rails into your own dApp or treasury.",
    cta: "Book Demo",
    featured: false,
    perks: [
      "Whitelabel vault SDK",
      "Dedicated relayer set",
      "SLA + on-call guard",
      "Governance seat",
    ],
  },
]

export const FAQS = [
  {
    q: "What exactly is a Fluid Asset Stream?",
    a: "A continuous, programmable flow of value secured by your staked position. Instead of discrete deposits and withdrawals, capital streams between vaults and counterparties block by block — so your assets are never idle.",
  },
  {
    q: "Is RIVR custodial?",
    a: "No. RIVR is fully non-custodial. The protocol routes intents and signatures; your private keys and funds never leave your wallet at any point.",
  },
  {
    q: "How is sub-2s finality possible?",
    a: "The finality engine uses a BFT settlement layer with deterministic ordering. Once a trade is included, it is cryptographically final — there is no reorg window or probabilistic confirmation to wait on.",
  },
  {
    q: "Which chains are supported?",
    a: "RIVR currently spans 9 EVM and EVM-adjacent chains through its message bus, with new rollups added through governance roughly every quarter.",
  },
  {
    q: "Has the protocol been audited?",
    a: "Yes. Core modules are formally verified and have passed multiple independent audits, with a permanent bug bounty and the Sentinel guard set monitoring on-chain activity 24/7.",
  },
]

export const TICKER = [
  "TVL $2.41B",
  "RIVR $4.82 ▲ 6.3%",
  "FINALITY 1.74s",
  "STREAMS 38,204 LIVE",
  "AVG APY 8.5%",
  "GAS 12 gwei",
  "VAULTS 14 ACTIVE",
  "CHAINS 9 ONLINE",
]
