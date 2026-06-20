import {
  CheckSquare,
  Users,
  CalendarClock,
  Zap,
  Bell,
  BarChart3,
  type LucideIcon,
} from "lucide-react"

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "Workflow", href: "#workflow" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export type Feature = {
  icon: LucideIcon
  title: string
  body: string
  accent: string
}

export const features: Feature[] = [
  {
    icon: CheckSquare,
    title: "Tactile task boards",
    body: "Drag, drop and check off work on soft, pressable cards that respond to every touch with gentle depth.",
    accent: "var(--color-accent)",
  },
  {
    icon: Users,
    title: "Calm collaboration",
    body: "Assign owners, leave comments and share boards. Everyone sees the same quiet, focused workspace.",
    accent: "var(--color-mint)",
  },
  {
    icon: CalendarClock,
    title: "Timeline & deadlines",
    body: "Plan sprints on a clean timeline. Due dates surface gently — never a screaming red banner.",
    accent: "var(--color-amber)",
  },
  {
    icon: Zap,
    title: "One-tap automations",
    body: "Move a card and let Taskly do the rest — status updates, hand-offs and reminders fire automatically.",
    accent: "var(--color-accent)",
  },
  {
    icon: Bell,
    title: "Smart, soft reminders",
    body: "Nudges that respect your focus. Batched digests instead of a stream of interruptions.",
    accent: "var(--color-mint)",
  },
  {
    icon: BarChart3,
    title: "Progress you can feel",
    body: "Embossed progress rings and burndown charts make momentum visible at a single glance.",
    accent: "var(--color-amber)",
  },
]

export type Step = {
  no: string
  title: string
  body: string
}

export const steps: Step[] = [
  {
    no: "01",
    title: "Capture everything",
    body: "Drop tasks, notes and files into one soft inbox. Nothing slips through the cracks.",
  },
  {
    no: "02",
    title: "Shape your board",
    body: "Organise into lists, lanes and sprints with extruded cards you can rearrange instantly.",
  },
  {
    no: "03",
    title: "Flow & finish",
    body: "Press, complete, celebrate. Watch progress rings fill as your team ships work calmly.",
  },
]

export type Plan = {
  name: string
  price: string
  cadence: string
  blurb: string
  features: string[]
  featured?: boolean
  cta: string
}

export const plans: Plan[] = [
  {
    name: "Solo",
    price: "$0",
    cadence: "free forever",
    blurb: "For individuals organising personal projects and goals.",
    features: ["Up to 3 boards", "Unlimited tasks", "Soft reminders", "Mobile + web apps"],
    cta: "Start free",
  },
  {
    name: "Team",
    price: "$9",
    cadence: "per user / month",
    blurb: "For small teams that want to move together, calmly.",
    features: [
      "Unlimited boards",
      "Real-time collaboration",
      "Timeline & deadlines",
      "One-tap automations",
      "Progress analytics",
    ],
    featured: true,
    cta: "Get started now",
  },
  {
    name: "Studio",
    price: "$19",
    cadence: "per user / month",
    blurb: "For growing studios that need control and depth.",
    features: [
      "Everything in Team",
      "Advanced permissions",
      "Custom workflows",
      "Priority support",
      "SSO & audit log",
    ],
    cta: "Talk to sales",
  },
]

export type Faq = { q: string; a: string }

export const faqs: Faq[] = [
  {
    q: "What makes Taskly different?",
    a: "Taskly is built around a single, soft surface — a calm 'soft UI' workspace where every control has gentle, tactile depth. It is designed to reduce the visual noise of typical project tools so you can focus on the work itself.",
  },
  {
    q: "Can I use Taskly with my team?",
    a: "Absolutely. Invite teammates, assign owners, comment on cards and share boards in real time. The Team plan unlocks unlimited boards, automations and progress analytics.",
  },
  {
    q: "Is there a free plan?",
    a: "Yes — the Solo plan is free forever and includes up to 3 boards, unlimited tasks and soft reminders across mobile and web. No credit card required.",
  },
  {
    q: "Do you have mobile apps?",
    a: "Taskly works beautifully on the web and ships native-feeling iOS and Android apps, so your boards stay in sync wherever you are.",
  },
  {
    q: "How does billing work?",
    a: "Paid plans are billed per active user, monthly or annually. You can upgrade, downgrade or cancel at any time and only pay for the seats you use.",
  },
]

export const stats = [
  { value: "2,700+", label: "happy customers" },
  { value: "4.9/5", label: "average rating" },
  { value: "1.2M", label: "tasks shipped weekly" },
  { value: "98%", label: "would recommend" },
]

export const trustedBy = ["Northwind", "Lumen", "Cascade", "Vertex", "Atlas"]
