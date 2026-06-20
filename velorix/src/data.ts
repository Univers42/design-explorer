import {
  Factory,
  Cog,
  Container,
  Zap,
  ShieldCheck,
  TrendingUp,
  Globe2,
  Layers,
  Cpu,
  Gauge,
  Building2,
  HardHat,
} from "lucide-react"

export const NAV_ITEMS = [
  { label: "Thesis", href: "#thesis" },
  { label: "Sectors", href: "#sectors" },
  { label: "Track Record", href: "#track" },
  { label: "Process", href: "#process" },
  { label: "Funds", href: "#funds" },
  { label: "FAQ", href: "#faq" },
]

export const HERO_STATS = [
  { value: "$8.4B", label: "Assets under management" },
  { value: "47", label: "Industrial assets owned" },
  { value: "18.6%", label: "Net IRR since inception" },
]

export const PILLARS = [
  {
    icon: Factory,
    title: "Own the real economy",
    body: "We acquire and operate the factories, depots and grids that move physical goods — hard assets that compound through cycles, not slideware.",
  },
  {
    icon: ShieldCheck,
    title: "Downside engineered first",
    body: "Every deal is underwritten to survive a recession before it is allowed to chase upside. Replacement-cost discipline, conservative leverage.",
  },
  {
    icon: TrendingUp,
    title: "Operate, don't just hold",
    body: "Our in-house operators install lean systems, automation and energy retrofits — turning tired plants into category-leading cash machines.",
  },
  {
    icon: Globe2,
    title: "Inflation moves with us",
    body: "Contracted, CPI-linked revenue across logistics and energy means rising prices flow to our investors instead of eroding them.",
  },
]

export const SECTORS = [
  {
    icon: Factory,
    name: "Advanced Manufacturing",
    metric: "21 plants",
    body: "Precision components, EV drivetrains and aerospace tooling. Reshored, automated, recapitalised.",
  },
  {
    icon: Container,
    name: "Logistics & Freight",
    metric: "9.2M sq ft",
    body: "Cross-dock terminals and last-mile depots positioned on the corridors that never go quiet.",
  },
  {
    icon: Zap,
    name: "Energy & Grid",
    metric: "1.4 GW",
    body: "Behind-the-meter generation, storage and transmission upgrades powering our portfolio and the region.",
  },
  {
    icon: Cog,
    name: "Industrial Machinery",
    metric: "$1.1B fleet",
    body: "Heavy equipment leasing and remanufacturing — utilisation we control, residuals we engineer.",
  },
]

export const TRACK = [
  { value: 18.6, suffix: "%", label: "Net IRR", note: "since 2009 inception" },
  { value: 2.4, suffix: "x", label: "Gross MOIC", note: "blended across funds" },
  { value: 96, suffix: "%", label: "Capital returned", note: "of realised deals at or above plan" },
  { value: 0, suffix: "", label: "Defaults", note: "across senior credit positions", display: "0" },
]

export const PROCESS = [
  {
    n: "01",
    icon: Layers,
    title: "Source",
    body: "Proprietary deal flow from 30 years of operator relationships — most never reach the open market.",
  },
  {
    n: "02",
    icon: Gauge,
    title: "Underwrite",
    body: "Replacement-cost floor, stress-tested to a deep recession, sensitivity on rates, freight and energy.",
  },
  {
    n: "03",
    icon: HardHat,
    title: "Transform",
    body: "Operators on-site within 90 days installing automation, lean lines and energy retrofits.",
  },
  {
    n: "04",
    icon: Building2,
    title: "Compound",
    body: "Hold for cash yield, recapitalise at scale, and exit to strategics at premium multiples.",
  },
]

export const FUNDS = [
  {
    name: "Core Income",
    tag: "Open",
    minimum: "$250k",
    target: "9–11%",
    horizon: "Evergreen",
    features: [
      "Stabilised, cash-yielding industrial assets",
      "Quarterly distributions",
      "CPI-linked lease escalators",
      "Conservative 45% leverage cap",
    ],
    accent: false,
  },
  {
    name: "Value-Add IV",
    tag: "Most subscribed",
    minimum: "$1M",
    target: "16–19%",
    horizon: "7-year",
    features: [
      "Operational turnarounds & reshoring",
      "In-house operator playbook",
      "Energy & automation retrofits",
      "Co-investment rights for LPs",
    ],
    accent: true,
  },
  {
    name: "Opportunistic Credit",
    tag: "By invitation",
    minimum: "$5M",
    target: "12–14%",
    horizon: "5-year",
    features: [
      "Senior secured against hard assets",
      "Floating-rate, downside-first",
      "First-lien on machinery & real estate",
      "Zero defaults to date",
    ],
    accent: false,
  },
]

export const FAQS = [
  {
    q: "What exactly does Velorix invest in?",
    a: "Real-economy industrial assets — manufacturing plants, logistics terminals, energy generation and heavy machinery. We own and operate the physical infrastructure that produces and moves goods, rather than trading paper exposure to it.",
  },
  {
    q: "How does Velorix protect capital in a downturn?",
    a: "Every acquisition is underwritten to a replacement-cost floor and stress-tested against a deep recession before upside is considered. We cap leverage conservatively, favour contracted CPI-linked revenue, and hold senior positions secured against hard assets.",
  },
  {
    q: "Who can invest, and what is the minimum?",
    a: "Our funds are open to accredited and institutional investors. Minimums range from $250k for the Core Income strategy to $5M for Opportunistic Credit. Onboarding includes full KYC and a suitability review with our investor relations team.",
  },
  {
    q: "How are returns distributed?",
    a: "Core Income pays quarterly cash distributions. Value-Add IV compounds through the hold and realises at exit. Across all strategies, LPs receive full transparency through our reporting portal, including asset-level operating metrics.",
  },
  {
    q: "What makes Velorix different from a typical PE firm?",
    a: "We are operators first. Within 90 days of acquisition our in-house engineering teams are on the factory floor installing automation, lean systems and energy retrofits. We create value by running better businesses, not just by financial engineering.",
  },
]

export const TICKER = [
  { icon: Cpu, text: "Automation deployed across 21 plants" },
  { icon: Zap, text: "1.4 GW behind-the-meter capacity" },
  { icon: Container, text: "9.2M sq ft of logistics under management" },
  { icon: TrendingUp, text: "18.6% net IRR since inception" },
  { icon: ShieldCheck, text: "Zero defaults on senior credit" },
  { icon: Globe2, text: "Operating across 6 industrial corridors" },
]
