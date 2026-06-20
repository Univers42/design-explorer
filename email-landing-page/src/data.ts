import {
  Inbox,
  Sparkles,
  ShieldCheck,
  Wand2,
  Clock,
  Layers,
  Send,
  Search,
  type LucideIcon,
} from "lucide-react"

export type Feature = {
  icon: LucideIcon
  title: string
  body: string
  accent: string
}

export const features: Feature[] = [
  {
    icon: Wand2,
    title: "Triage that thinks",
    body: "Aura reads every thread, surfaces what matters, and silences the rest. Your inbox arrives pre-sorted into a tactile, depth-mapped stack.",
    accent: "gold",
  },
  {
    icon: Send,
    title: "Drafts in your voice",
    body: "One keystroke generates a reply that sounds exactly like you — tone, signature, and intent matched from your last ten thousand sends.",
    accent: "emerald",
  },
  {
    icon: Search,
    title: "Search that understands",
    body: "Ask in plain language. \"The contract Sara sent in March\" resurfaces instantly, attachments and all, rendered in crisp detail.",
    accent: "silver",
  },
  {
    icon: ShieldCheck,
    title: "Privacy, engineered deep",
    body: "On-device summarization and end-to-end encryption. Your mail is yours — models never train on a single word of it.",
    accent: "burgundy",
  },
  {
    icon: Clock,
    title: "Send-later, perfected",
    body: "Aura learns the windows your recipients actually open. Schedule once; it lands when it will be read.",
    accent: "gold",
  },
  {
    icon: Layers,
    title: "Threads with real depth",
    body: "Conversations render as parallax stacks you can fly through — every message a physical card you can lift, pin, and snooze.",
    accent: "emerald",
  },
]

export type Plan = {
  name: string
  price: string
  cadence: string
  blurb: string
  features: string[]
  cta: string
  featured?: boolean
}

export const plans: Plan[] = [
  {
    name: "Solo",
    price: "$0",
    cadence: "forever",
    blurb: "For one inbox that needs to feel weightless.",
    features: [
      "1 connected mailbox",
      "AI triage & smart inbox",
      "50 AI drafts / month",
      "Natural-language search",
    ],
    cta: "Start free",
  },
  {
    name: "Pro",
    price: "$12",
    cadence: "per month",
    blurb: "For people who live in their inbox all day.",
    features: [
      "Up to 5 mailboxes",
      "Unlimited AI drafts",
      "Send-later intelligence",
      "Priority on-device models",
      "3D thread navigation",
    ],
    cta: "Go Pro",
    featured: true,
  },
  {
    name: "Studio",
    price: "$29",
    cadence: "per seat / mo",
    blurb: "For teams that ship over email.",
    features: [
      "Everything in Pro",
      "Shared inboxes & roles",
      "Custom voice models",
      "SAML SSO + audit log",
      "Dedicated success engineer",
    ],
    cta: "Talk to sales",
  },
]

export type Faq = { q: string; a: string }

export const faqs: Faq[] = [
  {
    q: "Which email providers does Aura connect to?",
    a: "Gmail, Outlook, iCloud, Fastmail, and any IMAP/SMTP account. Connect as many as your plan allows — they unify into a single depth-sorted inbox.",
  },
  {
    q: "Is my email used to train AI models?",
    a: "Never. Summarization and drafting run on-device or in an isolated enclave keyed to you. No human reads your mail and no model is trained on it.",
  },
  {
    q: "What is the '3D thread navigation' I keep hearing about?",
    a: "Long conversations render as a stacked, parallax timeline you can fly through — each message is a physical card with real shadow and depth, so context never collapses into a flat scroll.",
  },
  {
    q: "Can I keep my existing signature and rules?",
    a: "Yes. Aura imports your signatures, filters, and labels on first sync, then enhances them with intelligent triage you can override at any time.",
  },
  {
    q: "Do you have a Windows / Linux app?",
    a: "macOS and iOS ship today, with a polished web app for everyone else. Native Windows and Linux builds are in beta — join the waitlist and we'll send a key.",
  },
]

export const stats = [
  { value: "3.1 hrs", label: "saved per week, per user" },
  { value: "92%", label: "of triage accepted as-is" },
  { value: "180ms", label: "median AI draft latency" },
  { value: "0", label: "words used to train models" },
]

export const inbox = [
  {
    sender: "Sara Lindqvist",
    initials: "SL",
    subject: "Re: Q3 partnership — redlines attached",
    preview: "Legal signed off on clauses 4 and 7. One small ask on the renewal window…",
    time: "9:24",
    tag: "Priority",
    unread: true,
    icon: Inbox,
  },
  {
    sender: "Aura Digest",
    initials: "AU",
    subject: "Your morning, summarized",
    preview: "4 threads need a reply, 11 archived for you, 0 require a meeting. Here's the gist…",
    time: "8:00",
    tag: "AI",
    unread: true,
    icon: Sparkles,
  },
  {
    sender: "Marcus Reyes",
    initials: "MR",
    subject: "Deck v6 — ready for your eyes",
    preview: "Pulled the new render into slide 12. Curious what you think of the depth pass…",
    time: "Yest",
    tag: "Work",
    unread: false,
    icon: Inbox,
  },
  {
    sender: "Naoki Tanaka",
    initials: "NT",
    subject: "Dinner Friday?",
    preview: "That place by the water finally reopened. 7:30 if you're around — bring the camera…",
    time: "Yest",
    tag: "Personal",
    unread: false,
    icon: Inbox,
  },
]
