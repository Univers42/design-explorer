import {
  Wallet,
  PiggyBank,
  LineChart,
  ShieldCheck,
  Sprout,
  Receipt,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "Explore", href: "#explore" },
  { label: "Pricing", href: "#pricing" },
  { label: "Perks", href: "#perks" },
  { label: "Reach", href: "#reach" },
]

export const MARQUEE = [
  "NO FINE PRINT",
  "REAL RATES",
  "BANK FROM YOUR POCKET",
  "ZERO HIDDEN FEES",
  "MONEY, UNFILTERED",
  "GROW WHAT YOU KEEP",
]

export const FEATURES = [
  {
    icon: Wallet,
    tag: "01",
    title: "Spend out loud",
    body: "Every swipe scribbled into one honest ledger. No buried fees, no asterisks, no surprise Sunday charges.",
    color: "kraft",
  },
  {
    icon: PiggyBank,
    tag: "02",
    title: "Stash on autopilot",
    body: "Round-ups and rules that quietly tuck money away. You set the messy goal — we keep the receipts.",
    color: "moss",
  },
  {
    icon: LineChart,
    tag: "03",
    title: "Watch it grow",
    body: "Index baskets sketched in plain English. Real returns, drawn out so you actually understand them.",
    color: "clay",
  },
  {
    icon: ShieldCheck,
    tag: "04",
    title: "Locked down",
    body: "Bank-grade vaults, freeze-it-in-one-tap cards, and alerts the second something looks off.",
    color: "ink",
  },
  {
    icon: Sprout,
    tag: "05",
    title: "Plant for later",
    body: "Retirement that compounds while you sleep. Evergreen by name, evergreen by the numbers.",
    color: "moss",
  },
  {
    icon: Receipt,
    tag: "06",
    title: "Split the chaos",
    body: "Bills, rent, the group trip nobody booked. Split it, chase it, settle it — all in one thread.",
    color: "kraft",
  },
]

export const STATS = [
  { value: "0", label: "hidden fees", sub: "promise, in pencil" },
  { value: "4.61%", label: "on every dollar saved", sub: "no minimum" },
  { value: "390k", label: "people banking raw", sub: "& counting" },
  { value: "2 min", label: "to open an account", sub: "no paperwork" },
]

export const PLANS = [
  {
    name: "Scrap",
    price: "$0",
    cadence: "/forever",
    tagline: "Everything to start banking honestly.",
    features: [
      "No-fee everyday account",
      "Round-up auto-savings",
      "Instant spend alerts",
      "1 shared vault",
    ],
    cta: "Start free",
    featured: false,
    rot: "rot-1",
  },
  {
    name: "Evergreen",
    price: "$9",
    cadence: "/month",
    tagline: "For people growing money on purpose.",
    features: [
      "Everything in Scrap",
      "4.61% on savings",
      "Index investing baskets",
      "Unlimited shared vaults",
      "Priority human support",
    ],
    cta: "Go Evergreen",
    featured: true,
    rot: "rot-2",
  },
  {
    name: "Forest",
    price: "$24",
    cadence: "/month",
    tagline: "Wealth tools for the whole household.",
    features: [
      "Everything in Evergreen",
      "Up to 6 family members",
      "Tax-loss harvesting",
      "Dedicated advisor",
      "Estate & legacy planning",
    ],
    cta: "Plant the Forest",
    featured: false,
    rot: "rot-3",
  },
]

export const FAQS = [
  {
    q: "Is Evergreen Finance a real bank?",
    a: "We partner with FDIC-insured banks, so your deposits are covered up to $250,000. We do the app; the grown-ups hold the vault.",
  },
  {
    q: "Where's the catch on 4.61%?",
    a: "There isn't one. No minimum balance, no lock-ups, no teaser rate that vanishes next month. We make money on the spread, not on your confusion.",
  },
  {
    q: "Can I move my existing accounts over?",
    a: "Yes. Link your old bank, hit 'switch', and we drag your direct deposits and standing payments across. Most folks finish in under ten minutes.",
  },
  {
    q: "What does 'money, unfiltered' actually mean?",
    a: "It means we show you the raw numbers — fees, returns, risk — without the glossy spin. If something costs you, you'll see it in plain handwriting.",
  },
  {
    q: "Is my data sold to anyone?",
    a: "Never. We don't sell, rent, or 'partner-share' your financial data. Your ledger is yours; we're just holding the pencil.",
  },
]
