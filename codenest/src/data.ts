import {
  Terminal,
  Rocket,
  Users,
  GitBranch,
  Trophy,
  Cpu,
  type LucideIcon,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "Tracks", href: "#tracks" },
  { label: "Projects", href: "#projects" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export type Feature = {
  icon: LucideIcon
  title: string
  body: string
  color: string // tailwind bg-* token
}

export const FEATURES: Feature[] = [
  {
    icon: Terminal,
    title: "Code in the browser",
    body: "Zero setup. A full IDE, terminal and live preview run in your tab from minute one.",
    color: "bg-cyan",
  },
  {
    icon: Users,
    title: "Taught by pros",
    body: "Lessons built and reviewed by engineers shipping at real product companies.",
    color: "bg-pink",
  },
  {
    icon: GitBranch,
    title: "Real git workflow",
    body: "Branch, commit, open PRs and get automated review on every project you build.",
    color: "bg-lime",
  },
  {
    icon: Rocket,
    title: "Ship to a portfolio",
    body: "Every track ends with a deployed app and a case study recruiters actually read.",
    color: "bg-yellow",
  },
  {
    icon: Trophy,
    title: "XP + streaks",
    body: "Earn XP, keep a daily streak and climb the cohort board. Learning that sticks.",
    color: "bg-orange",
  },
  {
    icon: Cpu,
    title: "AI pair tutor",
    body: "Stuck at 2am? A tutor that explains the why, never just dumps the answer.",
    color: "bg-violet",
  },
]

export type Track = {
  tag: string
  title: string
  lessons: number
  hours: number
  level: string
  color: string
  stack: string[]
}

export const TRACKS: Track[] = [
  {
    tag: "01",
    title: "Frontend Foundations",
    lessons: 84,
    hours: 42,
    level: "Beginner",
    color: "bg-cyan",
    stack: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    tag: "02",
    title: "Full-Stack Engineer",
    lessons: 132,
    hours: 96,
    level: "Intermediate",
    color: "bg-pink",
    stack: ["Node", "Postgres", "Next.js", "Auth"],
  },
  {
    tag: "03",
    title: "Data & AI Builder",
    lessons: 98,
    hours: 70,
    level: "Advanced",
    color: "bg-lime",
    stack: ["Python", "Pandas", "PyTorch", "LLMs"],
  },
]

export const STACK = [
  "JavaScript",
  "TypeScript",
  "React",
  "Node.js",
  "Python",
  "PostgreSQL",
  "Docker",
  "Next.js",
  "Tailwind",
  "Git",
  "GraphQL",
  "PyTorch",
]

export type Plan = {
  name: string
  price: string
  cadence: string
  tagline: string
  features: string[]
  cta: string
  featured: boolean
  color: string
}

export const PLANS: Plan[] = [
  {
    name: "Hobby",
    price: "$0",
    cadence: "forever",
    tagline: "Kick the tyres on the first track.",
    features: [
      "Frontend Foundations track",
      "In-browser IDE",
      "Community Discord",
      "Public portfolio page",
    ],
    cta: "Start free",
    featured: false,
    color: "bg-cyan",
  },
  {
    name: "Pro",
    price: "$24",
    cadence: "/ month",
    tagline: "Everything you need to get hired.",
    features: [
      "All tracks + projects",
      "Automated PR review",
      "AI pair tutor (unlimited)",
      "Certificates + XP board",
      "Career & resume reviews",
    ],
    cta: "Go Pro",
    featured: true,
    color: "bg-yellow",
  },
  {
    name: "Teams",
    price: "$19",
    cadence: "/ seat",
    tagline: "Level up the whole eng org.",
    features: [
      "Everything in Pro",
      "Cohort dashboards",
      "Custom learning paths",
      "SSO + invoicing",
    ],
    cta: "Talk to us",
    featured: false,
    color: "bg-lime",
  },
]

export type Faq = { q: string; a: string }

export const FAQS: Faq[] = [
  {
    q: "Do I need any experience?",
    a: "Nope. The Frontend Foundations track assumes zero code. We start with what a variable is and end with you deploying a React app.",
  },
  {
    q: "Is everything in the browser?",
    a: "Yes. The IDE, terminal, package installs and live preview all run in your tab. Nothing to install, works on a Chromebook.",
  },
  {
    q: "Will this get me a job?",
    a: "Tracks are built around an employable portfolio. You ship deployed projects, get mock interviews and resume reviews on Pro.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Anytime, one click, no email gymnastics. Pro is month-to-month and you keep every certificate you earned.",
  },
  {
    q: "Is there a student discount?",
    a: "Yes — 50% off Pro with a valid .edu address. Hit the contact form below and we will sort you out.",
  },
]
