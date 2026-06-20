import {
  Clapperboard,
  Scissors,
  TrendingUp,
  Megaphone,
  Sparkles,
  Rocket,
  type LucideIcon,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export type Service = {
  icon: LucideIcon
  title: string
  body: string
  color: string // tailwind bg class
  on: string // tailwind text class for contrast
}

export const SERVICES: Service[] = [
  {
    icon: Clapperboard,
    title: "Short-Form Strategy",
    body: "Hook frameworks, content pillars and a posting cadence engineered for the For-You page.",
    color: "bg-buzz",
    on: "text-ink",
  },
  {
    icon: Scissors,
    title: "Editing & Reels",
    body: "Scroll-stopping cuts, captions and sound design that retain viewers past the 3-second wall.",
    color: "bg-flame",
    on: "text-paper",
  },
  {
    icon: Megaphone,
    title: "Creator Distribution",
    body: "Seeding to a vetted creator network so your message multiplies across accounts overnight.",
    color: "bg-sky",
    on: "text-paper",
  },
  {
    icon: TrendingUp,
    title: "Growth Analytics",
    body: "Per-video dashboards tracking watch-time, shares and follower velocity — not vanity likes.",
    color: "bg-mint",
    on: "text-paper",
  },
  {
    icon: Sparkles,
    title: "Trend Engineering",
    body: "We catch sounds and formats while they're climbing, then ride them on your brand's terms.",
    color: "bg-grape",
    on: "text-paper",
  },
  {
    icon: Rocket,
    title: "Paid Amplification",
    body: "Spark Ads and whitelisting that pour fuel on the posts already proving organic traction.",
    color: "bg-ink",
    on: "text-paper",
  },
]

export type Step = { no: string; title: string; body: string }

export const STEPS: Step[] = [
  {
    no: "01",
    title: "Decode",
    body: "We audit your niche, hooks and competitors, then map the exact formats the algorithm rewards in your space.",
  },
  {
    no: "02",
    title: "Produce",
    body: "Our editors batch a month of reels in days — scripted, captioned, sound-matched and ready to post.",
  },
  {
    no: "03",
    title: "Distribute",
    body: "We publish, seed and amplify, watching the first hour like hawks to push winners harder.",
  },
  {
    no: "04",
    title: "Compound",
    body: "Every viral post feeds the next. We double down on what spikes and retire what stalls.",
  },
]

export type Plan = {
  name: string
  price: string
  cadence: string
  blurb: string
  features: string[]
  cta: string
  highlight: boolean
  accent: string // bg class for header block
  on: string
}

export const PLANS: Plan[] = [
  {
    name: "Spark",
    price: "$2.4k",
    cadence: "/ month",
    blurb: "For founders testing short-form for the first time.",
    features: ["12 reels per month", "Hook & script writing", "1 distribution channel", "Monthly report"],
    cta: "Start sparking",
    highlight: false,
    accent: "bg-sky",
    on: "text-paper",
  },
  {
    name: "Viral",
    price: "$5.8k",
    cadence: "/ month",
    blurb: "Our most-loved plan for brands ready to dominate the feed.",
    features: [
      "30 reels per month",
      "Trend engineering",
      "Creator seeding network",
      "Weekly growth call",
      "Live analytics dashboard",
    ],
    cta: "Go viral",
    highlight: true,
    accent: "bg-flame",
    on: "text-paper",
  },
  {
    name: "Buzzwide",
    price: "Custom",
    cadence: "",
    blurb: "Full-funnel short-form for multi-market teams.",
    features: ["Unlimited reels", "Dedicated pod", "Paid amplification", "Priority editing", "Quarterly strategy"],
    cta: "Talk to us",
    highlight: false,
    accent: "bg-grape",
    on: "text-paper",
  },
]

export const FAQS = [
  {
    q: "How fast until something actually goes viral?",
    a: "Virality is never guaranteed, but our clients typically see their first breakout post within the first 30 days. We optimise relentlessly so the odds compound every single week.",
  },
  {
    q: "Do you write and film, or just edit?",
    a: "Both. We can run the full pipeline — scripting, capture direction, editing and posting — or plug into your existing footage. Most brands start with us editing their raw clips, then scale up.",
  },
  {
    q: "Which platforms do you cover?",
    a: "TikTok, Instagram Reels and YouTube Shorts are our core. We tailor each cut to the native rhythm of the platform rather than reposting one master file everywhere.",
  },
  {
    q: "Is there a minimum commitment?",
    a: "Plans run month-to-month after an initial 3-month ramp. Short-form is a compounding game, and three months is the honest window to let the flywheel spin up.",
  },
]

export const STATS = [
  { value: "1.4B", label: "Views generated" },
  { value: "320+", label: "Brands launched" },
  { value: "47", label: "#1 trending posts" },
  { value: "8.9x", label: "Avg. reach lift" },
]

export const MARQUEE = [
  "VIRAL REELS",
  "FOR-YOU PAGE",
  "SHORT-FORM",
  "TREND ENGINEERING",
  "CREATOR SEEDING",
  "HOOK SCIENCE",
  "WATCH-TIME",
  "ALGORITHM-FIRST",
]
