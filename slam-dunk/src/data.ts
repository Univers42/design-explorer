import {
  Zap,
  Flame,
  Shield,
  Wind,
  Target,
  Gauge,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "Gear", href: "#gear" },
  { label: "Tech", href: "#tech" },
  { label: "Drops", href: "#drops" },
  { label: "FAQ", href: "#faq" },
] as const

export const MARQUEE_WORDS = [
  "OWN THE COURT",
  "ZERO EXCUSES",
  "RISE UP",
  "BUILT TO BOUNCE",
  "NO DAYS OFF",
  "GAME ON",
] as const

export const STATS = [
  { value: "48", suffix: "H", label: "Drop sell-out", color: "bg-pink" },
  { value: "2.4", suffix: "M", label: "Pairs on court", color: "bg-cyan" },
  { value: "94", suffix: "%", label: "Repeat ballers", color: "bg-yellow" },
  { value: "12", suffix: "", label: "Pro signatures", color: "bg-green" },
] as const

export const FEATURES = [
  {
    icon: Zap,
    title: "Explosive Pop",
    body: "Carbon-spring midsole returns 13% more energy on every jump. Get up faster, stay up longer.",
    color: "bg-pink",
  },
  {
    icon: Shield,
    title: "Lockdown Fit",
    body: "Cage-knit upper wraps the foot like tape. Cut hard, plant harder — zero slip.",
    color: "bg-cyan",
  },
  {
    icon: Wind,
    title: "Breathe Easy",
    body: "Vented mesh tongue dumps heat fast so the fourth quarter feels like the first.",
    color: "bg-yellow",
  },
  {
    icon: Target,
    title: "Court Grip",
    body: "Herringbone rubber bites every surface — hardwood, blacktop, the rec down the street.",
    color: "bg-green",
  },
  {
    icon: Gauge,
    title: "Featherweight",
    body: "9.6 oz of pure go. Light enough to forget, tough enough to abuse all season.",
    color: "bg-purple text-paper",
  },
  {
    icon: Flame,
    title: "Loud By Design",
    body: "Block colorways that pop on camera and in the paint. Be impossible to miss.",
    color: "bg-orange",
  },
] as const

export const PRODUCTS = [
  {
    name: "RISER 1",
    tag: "SIGNATURE",
    price: "$165",
    desc: "The flagship high-top. Maximum lift, maximum lock.",
    bg: "bg-pink",
    accent: "bg-cyan",
  },
  {
    name: "BLACKTOP",
    tag: "OUTDOOR",
    price: "$120",
    desc: "Built to survive the asphalt jungle. Bulletproof tread.",
    bg: "bg-cyan",
    accent: "bg-yellow",
  },
  {
    name: "FLASH LOW",
    tag: "SPEED",
    price: "$140",
    desc: "Low-cut speed demon for guards who live in transition.",
    bg: "bg-yellow",
    accent: "bg-purple",
  },
] as const

export const TIERS = [
  {
    name: "ROOKIE",
    price: "$0",
    cadence: "free",
    blurb: "Get in the game.",
    color: "bg-cyan",
    features: [
      "Member-only drop alerts",
      "Free shipping over $75",
      "Standard 30-day returns",
    ],
    cta: "JOIN FREE",
    variant: "outline" as const,
  },
  {
    name: "STARTER",
    price: "$12",
    cadence: "/ mo",
    blurb: "For the regular hooper.",
    color: "bg-pink",
    features: [
      "Early access to every drop",
      "Free 2-day shipping, always",
      "10% off all gear",
      "Free pair swap once a year",
    ],
    cta: "GO STARTER",
    variant: "default" as const,
    featured: true,
  },
  {
    name: "ALL-STAR",
    price: "$29",
    cadence: "/ mo",
    blurb: "Run the whole show.",
    color: "bg-yellow",
    features: [
      "Everything in Starter",
      "Guaranteed limited-drop pair",
      "20% off + free customs",
      "Invite to live drop events",
    ],
    cta: "GO ALL-STAR",
    variant: "accent" as const,
  },
] as const

export const FAQS = [
  {
    q: "How do the sizes run?",
    a: "True to size for most ballers. If you play in thick socks or want a tighter lockdown fit, we suggest going a half size up. Full size guide ships with every pair.",
  },
  {
    q: "Are these legit for indoor league play?",
    a: "Absolutely. Every RISER and FLASH model meets non-marking court requirements and is approved for organized indoor leagues. The BLACKTOP is tuned for outdoor courts.",
  },
  {
    q: "What's the return policy?",
    a: "30 days, no questions. Hoop in them, test them, dunk in them. If they don't perform, send them back for a full refund or a free swap.",
  },
  {
    q: "When do new drops release?",
    a: "Limited drops hit the first Friday of every month at 10AM ET. Members get a 24-hour head start and guaranteed pairs on the All-Star tier.",
  },
  {
    q: "Do you ship internationally?",
    a: "We ship to 60+ countries. Duties are calculated at checkout so there are no surprises when your box lands.",
  },
] as const
