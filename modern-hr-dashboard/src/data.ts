import {
  Users,
  Briefcase,
  Laptop,
  AppWindow,
  CircleDollarSign,
  CalendarDays,
  Star,
  Settings,
} from "lucide-react"

export const NAV = [
  "Dashboard",
  "People",
  "Hiring",
  "Devices",
  "Apps",
  "Salary",
  "Calendar",
  "Reviews",
] as const

export const MODULES = [
  {
    icon: Users,
    title: "People",
    blurb: "A squishy org chart that bends to reorgs in a tap. Drag, drop, done.",
    tint: "#FFD85F",
  },
  {
    icon: Briefcase,
    title: "Hiring",
    blurb: "Pipelines you can push and pull. Cards bounce as candidates move stages.",
    tint: "#FF9ECD",
  },
  {
    icon: Laptop,
    title: "Devices",
    blurb: "Assign laptops, phones and badges. Every asset clicks into place.",
    tint: "#87CEEB",
  },
  {
    icon: AppWindow,
    title: "Apps",
    blurb: "Provision SaaS access on join, revoke on offboard. One soft switch.",
    tint: "#FFD85F",
  },
  {
    icon: CircleDollarSign,
    title: "Salary",
    blurb: "Run payroll with tactile sliders. Numbers settle with a satisfying snap.",
    tint: "#FF9ECD",
  },
  {
    icon: CalendarDays,
    title: "Calendar",
    blurb: "Time-off that springs back. Approve a request and watch it bloom.",
    tint: "#87CEEB",
  },
] as const

export const ICON_FOR = {
  Dashboard: Star,
  People: Users,
  Hiring: Briefcase,
  Devices: Laptop,
  Apps: AppWindow,
  Salary: CircleDollarSign,
  Calendar: CalendarDays,
  Reviews: Star,
  Configs: Settings,
} as const

export const PLANS = [
  {
    name: "Squish",
    price: "$6",
    unit: "/ seat · mo",
    blurb: "For small teams that want HR to feel good.",
    features: ["Up to 25 people", "People + Calendar", "Tactile org chart", "Email support"],
    featured: false,
  },
  {
    name: "Bounce",
    price: "$12",
    unit: "/ seat · mo",
    blurb: "The springy command center for scaling teams.",
    features: [
      "Unlimited people",
      "Hiring + Devices + Apps",
      "Payroll & salary bands",
      "Automations & SSO",
      "Priority support",
    ],
    featured: true,
  },
  {
    name: "Clay",
    price: "Custom",
    unit: "",
    blurb: "Enterprise-grade, molded to your org.",
    features: ["Everything in Bounce", "Custom roles & audit", "Dedicated CSM", "SLA & SCIM", "On-prem option"],
    featured: false,
  },
] as const

export const FAQS = [
  {
    q: "What does “deformable UI” actually mean for my team?",
    a: "Every control responds to touch — buttons squish, cards bounce, switches settle with spring physics. It is not decoration: the motion gives instant, haptic-like feedback so people trust that a click landed.",
  },
  {
    q: "Will all this animation slow things down or hurt accessibility?",
    a: "No. Motion is GPU-driven transforms only, and we fully honour prefers-reduced-motion — turn it on and Talvex becomes calm and flat while staying fully usable, with visible focus rings throughout.",
  },
  {
    q: "Can Talvex replace our current HRIS?",
    a: "Yes. People, hiring, devices, apps, salary, calendar and reviews live in one place, with SSO, SCIM provisioning and an audit trail on the Bounce and Clay plans.",
  },
  {
    q: "How long does onboarding take?",
    a: "Most teams import their roster via CSV or HRIS sync and are live the same afternoon. Clay customers get a dedicated CSM to mold the workspace to their org.",
  },
  {
    q: "Is my data secure?",
    a: "Data is encrypted in transit and at rest, hosted in SOC 2 Type II infrastructure, with role-based access and full audit logging on higher tiers.",
  },
]

export const PEOPLE = [
  { name: "Mara Quinn", role: "Design Lead", tint: "#FFD85F", initials: "MQ" },
  { name: "Diego Rivas", role: "Backend Eng", tint: "#87CEEB", initials: "DR" },
  { name: "Aiko Tan", role: "Recruiter", tint: "#FF9ECD", initials: "AT" },
  { name: "Sven Holt", role: "Data", tint: "#FFD85F", initials: "SH" },
]
