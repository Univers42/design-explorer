import {
  Rocket,
  LineChart,
  Coins,
  Megaphone,
  ShieldCheck,
  Sparkles,
} from "lucide-react"

export const VIDEO_SRC = "/hero.mp4"

export const navLinks = [
  { label: "Protocol", href: "#protocol" },
  { label: "Services", href: "#services" },
  { label: "Vaults", href: "#vaults" },
  { label: "FAQ", href: "#faq" },
]

export const heroStats = [
  { label: "TVL routed to growth", value: "$248.1M", delta: "+12.4%" },
  { label: "On-chain campaigns", value: "1,420", delta: "+38" },
  { label: "Avg. ROAS yield", value: "6.8x", delta: "+0.9x" },
]

export const ticker = [
  "BTC GROWTH INDEX +4.21%",
  "CREATIVE YIELD 6.8x",
  "REACH/SAT 0.00041",
  "WEB3 BRANDS ONBOARDED 312",
  "CAMPAIGN UPTIME 99.98%",
  "GAS-OPTIMIZED CREATIVE",
  "SETTLEMENT FINALITY 12 BLOCKS",
]

export const services = [
  {
    icon: Rocket,
    title: "Launch Engineering",
    desc: "Token launches, mint pages and go-to-market choreography tuned for mempool-grade attention.",
    metric: "0→100k in 9 days",
  },
  {
    icon: LineChart,
    title: "On-Chain Analytics",
    desc: "Wallet-level attribution. We trace every sat of spend to the reach, conversion and retention it earns.",
    metric: "Wallet-level ROAS",
  },
  {
    icon: Megaphone,
    title: "Signal & Distribution",
    desc: "Creative that compounds. CT threads, paid lift and founder narratives engineered to trend.",
    metric: "42M impressions / mo",
  },
  {
    icon: Coins,
    title: "Liquidity Branding",
    desc: "Position your protocol as digital gold. Identity systems, motion and tokenomics storytelling.",
    metric: "Trust, on display",
  },
  {
    icon: ShieldCheck,
    title: "Reputation Vault",
    desc: "Crisis-resistant comms and proof-of-reserve narratives that keep your community staked in.",
    metric: "99.98% uptime",
  },
  {
    icon: Sparkles,
    title: "Creative R&D",
    desc: "Generative campaigns, AI motion and experiential drops that turn holders into evangelists.",
    metric: "Always shipping",
  },
]

export const vaults = [
  {
    name: "Seed",
    price: "0.05",
    unit: "BTC / mo",
    blurb: "For pre-launch protocols finding product-market fit.",
    apy: "Up to 3.2x ROAS",
    features: [
      "Brand + identity system",
      "Launch landing page",
      "Weekly growth standup",
      "On-chain analytics lite",
    ],
    featured: false,
  },
  {
    name: "Growth",
    price: "0.18",
    unit: "BTC / mo",
    blurb: "The flagship vault for scaling Web3 brands.",
    apy: "Up to 6.8x ROAS",
    features: [
      "Everything in Seed",
      "Full distribution engine",
      "Wallet-level attribution",
      "Dedicated growth pod",
      "24/7 campaign telemetry",
    ],
    featured: true,
  },
  {
    name: "Institutional",
    price: "Custom",
    unit: "",
    blurb: "For L1s, exchanges and treasuries.",
    apy: "Bespoke yield curve",
    features: [
      "Everything in Growth",
      "Embedded creative team",
      "Proof-of-reserve comms",
      "Global event production",
      "Quarterly board reporting",
    ],
    featured: false,
  },
]

export const faqs = [
  {
    q: "Do you actually accept payment in Bitcoin?",
    a: "Yes. Vaults are denominated in BTC and settle on-chain, with stablecoin and fiat rails available. Every invoice ships with a verifiable transaction hash.",
  },
  {
    q: "What does \"wallet-level attribution\" mean?",
    a: "We connect creative touchpoints to on-chain behaviour — mints, swaps, stakes and retention — so you can see exactly which campaign moved which cohort of wallets.",
  },
  {
    q: "How fast can we go live?",
    a: "Seed engagements ship a launch surface in under two weeks. Growth pods are operational within 72 hours of contract finality.",
  },
  {
    q: "Is METRX a fund or an agency?",
    a: "We are a creative growth collective. We don't custody funds — we engineer the brand, distribution and telemetry that turn attention into measurable yield.",
  },
]
