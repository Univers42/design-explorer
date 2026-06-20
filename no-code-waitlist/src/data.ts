import {
  MousePointerClick,
  Boxes,
  Zap,
  Database,
  Share2,
  Sparkles,
  type LucideIcon,
} from "lucide-react"

export type Feature = {
  icon: LucideIcon
  title: string
  body: string
  accent: "pink" | "cyan" | "purple"
}

export const features: Feature[] = [
  {
    icon: MousePointerClick,
    title: "Drag. Drop. Done.",
    body: "Snap together pixel-perfect screens on an infinite canvas. No tags, no terminals — just vibes and components.",
    accent: "pink",
  },
  {
    icon: Boxes,
    title: "1,000+ Blox",
    body: "A chrome-plated library of buttons, forms, tables and flows. Re-skin any blok with one click of the holo-theme dial.",
    accent: "cyan",
  },
  {
    icon: Zap,
    title: "Ship at light speed",
    body: "Hit the big glossy button and your app deploys to a global edge in seconds. SSL, CDN and a sparkly URL included.",
    accent: "purple",
  },
  {
    icon: Database,
    title: "Backend on autopilot",
    body: "Tables, auth, files and APIs are wired for you. Connect Stripe, Sheets or your own DB without a single line.",
    accent: "cyan",
  },
  {
    icon: Share2,
    title: "Collab in real-time",
    body: "Cursors, comments and live previews. Build together like it's a 2002 chatroom — but actually productive.",
    accent: "pink",
  },
  {
    icon: Sparkles,
    title: "AI co-pilot ✦",
    body: "Describe it and watch Blox assemble the layout, copy and logic. Your retro-futuristic pair programmer never sleeps.",
    accent: "purple",
  },
]

export type Step = { n: string; title: string; body: string }

export const steps: Step[] = [
  { n: "01", title: "Pick a vibe", body: "Start from a chrome template or a blank canvas. Choose a holo palette and lock your aesthetic." },
  { n: "02", title: "Assemble blox", body: "Drag components onto the grid. Bind data, set actions, preview live — all without code." },
  { n: "03", title: "Beam it up", body: "Press launch. Your app goes live on a sparkly subdomain or your own. Instantly shareable." },
]

export type Plan = {
  name: string
  price: string
  cadence: string
  blurb: string
  perks: string[]
  cta: string
  featured?: boolean
  accent: "pink" | "cyan" | "purple"
}

export const plans: Plan[] = [
  {
    name: "Surfer",
    price: "$0",
    cadence: "/forever",
    blurb: "For dreamers dipping a toe into the no-code stream.",
    perks: ["1 live app", "300 Blox library", "Community CD-ROM", "novablox.app subdomain"],
    cta: "Start free",
    accent: "cyan",
  },
  {
    name: "Cyber Pro",
    price: "$19",
    cadence: "/month",
    blurb: "For builders shipping real product, fast.",
    perks: ["Unlimited apps", "Full 1,000+ Blox", "AI co-pilot ✦", "Custom domains", "Realtime collab", "Priority beam-up"],
    cta: "Join the waitlist",
    featured: true,
    accent: "pink",
  },
  {
    name: "Mainframe",
    price: "Let's talk",
    cadence: "",
    blurb: "For teams running mission-critical chrome.",
    perks: ["SSO + roles", "Audit logs", "Dedicated edge", "SLA + support droid", "Onboarding crew"],
    cta: "Contact sales",
    accent: "purple",
  },
]

export type Faq = { q: string; a: string }

export const faqs: Faq[] = [
  {
    q: "Do I really need zero code?",
    a: "Zero. NOVA*BLOX is fully visual — drag, drop, configure. If you can move a mouse, you can ship an app. Power users can drop in custom JS, but it's never required.",
  },
  {
    q: "When does the waitlist open up?",
    a: "We're beaming invites out in waves through Q3. Join the list and you'll get a glossy email the moment your slot is ready — earliest signups skip the queue.",
  },
  {
    q: "Can I bring my own backend?",
    a: "Absolutely. Connect REST or GraphQL APIs, Postgres, Supabase, Airtable or Google Sheets. Or use the built-in Blox database with auth, storage and serverless functions.",
  },
  {
    q: "Is my app actually mine?",
    a: "100%. Export your project any time, point your own domain at it, and own your data. No lock-in, no chrome cages.",
  },
  {
    q: "What does the waitlist cost?",
    a: "Nothing. Joining is free, and everyone on the list gets an extended Cyber Pro trial plus founder pricing locked in for life.",
  },
]

export const marquee = [
  "✦ NO CODE",
  "DRAG & DROP",
  "SHIP IN MINUTES",
  "1000+ BLOX",
  "AI CO-PILOT",
  "REALTIME COLLAB",
  "✦ ZERO TERMINALS",
  "PURE VIBES",
]
