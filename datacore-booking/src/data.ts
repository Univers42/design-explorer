import {
  CalendarDays,
  CreditCard,
  Bell,
  Users,
  Globe2,
  ShieldCheck,
  Zap,
  MessageSquare,
  BarChart3,
} from "lucide-react"

export const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Showcase", href: "#showcase" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export const stats = [
  { value: "2.4M+", label: "Bookings / month" },
  { value: "48ms", label: "Avg. sync latency" },
  { value: "99.98%", label: "Uptime SLA" },
  { value: "180+", label: "Countries served" },
]

export const features = [
  {
    icon: CalendarDays,
    title: "Unified calendar",
    body: "Every property, room and resource on one drag-to-book grid. Two-way sync with Google, Apple & Outlook.",
    accent: "primary",
  },
  {
    icon: CreditCard,
    title: "Payments built in",
    body: "Deposits, split pay and instant refunds. Settle in 135 currencies with zero plugins.",
    accent: "mint",
  },
  {
    icon: Bell,
    title: "Smart reminders",
    body: "Automated email & SMS nudges cut no-shows by up to 38%. Fully templated, on your brand.",
    accent: "gold",
  },
  {
    icon: Globe2,
    title: "Channel manager",
    body: "Push availability to 40+ marketplaces and your own site — never double-book again.",
    accent: "sky",
  },
  {
    icon: ShieldCheck,
    title: "SOC 2 secure",
    body: "Encrypted at rest & in transit, granular roles, and audit logs your compliance team will love.",
    accent: "pink",
  },
  {
    icon: BarChart3,
    title: "Live revenue",
    body: "Occupancy, lead-time and RevPAR in real time. Forecasts that actually move the needle.",
    accent: "primary",
  },
]

export const showcase = [
  { icon: Zap, label: "Instant confirm", value: "Booked in 9s" },
  { icon: Users, label: "Team seats", value: "Unlimited" },
  { icon: MessageSquare, label: "Guest inbox", value: "1 thread" },
]

export const pricing = [
  {
    name: "Solo",
    price: "$0",
    period: "/mo",
    tagline: "For one host getting started.",
    features: ["1 calendar", "50 bookings / mo", "Email reminders", "Community support"],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Studio",
    price: "$39",
    period: "/mo",
    tagline: "For growing teams & properties.",
    features: [
      "Unlimited calendars",
      "Unlimited bookings",
      "Payments + split pay",
      "SMS + email reminders",
      "Channel manager",
    ],
    cta: "Book a free demo",
    featured: true,
  },
  {
    name: "Scale",
    price: "$129",
    period: "/mo",
    tagline: "For multi-site operators.",
    features: ["Everything in Studio", "SOC 2 + SSO", "Revenue forecasting", "Dedicated manager", "API + webhooks"],
    cta: "Talk to sales",
    featured: false,
  },
]

export const faqs = [
  {
    q: "How fast can I migrate my existing bookings?",
    a: "Most teams are live in under an hour. Import a CSV or connect Google / Outlook and Datacore maps everything into the bento dashboard automatically — past, present and future reservations included.",
  },
  {
    q: "Do my guests need an account to book?",
    a: "No. Guests book in a single screen — pick a slot, pay if required, done. They get an instant confirmation and a one-thread inbox to reach you, no login walls.",
  },
  {
    q: "Can I take deposits and split payments?",
    a: "Yes. Charge a deposit at booking and the balance later, split across cards, or collect in full. We settle in 135 currencies with payouts on your schedule.",
  },
  {
    q: "What happens if I go over my plan limits?",
    a: "Nothing breaks. We'll flag it in your dashboard and let you upgrade in one click — bookings always go through, never blocked mid-checkout.",
  },
  {
    q: "Is there a free trial on paid plans?",
    a: "Every paid plan starts with a 14-day trial, no card required. Cancel any time and your data exports cleanly to CSV or back to your calendar.",
  },
]

export const tickerLogos = [
  "STAYHAUS",
  "Coastline Resorts",
  "Northwind Spa",
  "Orbit Tours",
  "Maison Lune",
  "Cabin Co.",
  "Atlas Rentals",
  "Verdé Retreats",
]
