import {
  Zap,
  Inbox,
  Wand2,
  Shield,
  Command,
  GitBranch,
  type LucideIcon,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Flow", href: "#flow" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export const MARQUEE_WORDS = [
  "INBOX ZERO",
  "NO FLUFF",
  "RAW SPEED",
  "AI TRIAGE",
  "ONE KEYSTROKE",
  "SHIP IT",
  "ZERO NOISE",
  "BRUTAL FOCUS",
]

export interface Feature {
  icon: LucideIcon
  no: string
  title: string
  body: string
  tone: "yellow" | "blue" | "red" | "green" | "pink" | "paper"
}

export const FEATURES: Feature[] = [
  {
    icon: Wand2,
    no: "01",
    title: "AI TRIAGE",
    body: "Every message sorted, summarized and ranked the second it lands. The model reads so you don't have to.",
    tone: "yellow",
  },
  {
    icon: Command,
    no: "02",
    title: "ONE-KEY DRAFTS",
    body: "Hit a single key. AuraMail drafts the reply in your voice. Edit, ⌘↵, gone. No blank-page paralysis.",
    tone: "blue",
  },
  {
    icon: Zap,
    no: "03",
    title: "RAW SPEED",
    body: "Native-fast keyboard everything. Open, archive, snooze, send — all under 40ms. No spinners. No mercy.",
    tone: "red",
  },
  {
    icon: Inbox,
    no: "04",
    title: "SPLIT INBOX",
    body: "Humans here. Newsletters there. Bots in the bin. Your real inbox stops being a junk drawer.",
    tone: "green",
  },
  {
    icon: GitBranch,
    no: "05",
    title: "FOLLOW-UPS",
    body: "Sent something that needs a nudge? AuraMail tracks the thread and pings you if it goes silent.",
    tone: "pink",
  },
  {
    icon: Shield,
    no: "06",
    title: "ZERO TRAINING",
    body: "End-to-end encrypted. Your mail never trains a public model. Self-host the AI if you want it that raw.",
    tone: "paper",
  },
]

export interface Step {
  no: string
  title: string
  body: string
}

export const STEPS: Step[] = [
  {
    no: "STEP 01",
    title: "CONNECT",
    body: "Plug in Gmail, Outlook or any IMAX inbox in 30 seconds. OAuth only. We never see your password.",
  },
  {
    no: "STEP 02",
    title: "TRIAGE",
    body: "Open AuraMail to a stack already sorted by the AI. Most of it is read, summarized, or already gone.",
  },
  {
    no: "STEP 03",
    title: "REPLY",
    body: "Blast through what's left with one-key drafts and keyboard sends. Hit the bottom of the pile.",
  },
  {
    no: "STEP 04",
    title: "CLOSE",
    body: "Inbox zero before your coffee's cold. Close the laptop. Go do literally anything else.",
  },
]

export interface Plan {
  name: string
  price: string
  cadence: string
  blurb: string
  features: string[]
  cta: string
  featured: boolean
  tone: "paper" | "yellow" | "ink"
}

export const PLANS: Plan[] = [
  {
    name: "SOLO",
    price: "$0",
    cadence: "/forever",
    blurb: "One inbox. Zero excuses.",
    features: [
      "1 connected inbox",
      "AI triage + summaries",
      "Split inbox",
      "Keyboard-first UI",
      "Community support",
    ],
    cta: "GET IT FREE",
    featured: false,
    tone: "paper",
  },
  {
    name: "PRO",
    price: "$12",
    cadence: "/month",
    blurb: "For people who live in email.",
    features: [
      "Unlimited inboxes",
      "One-key AI drafts",
      "Follow-up tracking",
      "Send later + snooze",
      "Priority support",
    ],
    cta: "START 14-DAY TRIAL",
    featured: true,
    tone: "yellow",
  },
  {
    name: "TEAM",
    price: "$29",
    cadence: "/seat/mo",
    blurb: "Shared inboxes, brutal SLAs.",
    features: [
      "Everything in PRO",
      "Shared team inboxes",
      "Assign + comment",
      "Self-hosted AI option",
      "SAML / SSO + audit log",
    ],
    cta: "TALK TO US",
    featured: false,
    tone: "ink",
  },
]

export interface Faq {
  q: string
  a: string
}

export const FAQS: Faq[] = [
  {
    q: "IS MY EMAIL ACTUALLY PRIVATE?",
    a: "Yes. AuraMail is end-to-end encrypted in transit and at rest. Your messages are never used to train any public model. On the TEAM plan you can self-host the AI entirely.",
  },
  {
    q: "WHICH PROVIDERS DO YOU SUPPORT?",
    a: "Gmail, Google Workspace, Outlook, Microsoft 365, Fastmail, and any standard IMAP/SMTP inbox. Connect as many as you want on PRO and TEAM.",
  },
  {
    q: "DO I HAVE TO LEARN A NEW APP?",
    a: "No. The whole point is brutal speed. There's a 60-second onboarding, sane defaults, and a single-key cheatsheet. Most people are at inbox zero on day one.",
  },
  {
    q: "WHAT IF THE AI GETS A REPLY WRONG?",
    a: "Nothing sends without you. AI drafts land in the composer — you read, edit, and hit send. AuraMail never auto-sends a message you didn't approve.",
  },
  {
    q: "CAN I CANCEL ANYTIME?",
    a: "Anytime, one click, no retention call, no dark patterns. Cancel and you drop to SOLO with your data intact. That's the deal.",
  },
]
