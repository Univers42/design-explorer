import {
  Brain,
  Radar,
  ShieldCheck,
  Workflow,
  Sparkles,
  BarChart3,
} from "lucide-react"

export const stats = [
  { value: "72%", label: "faster time-to-hire" },
  { value: "4.3x", label: "more qualified pipeline" },
  { value: "98%", label: "candidate match accuracy" },
  { value: "11M+", label: "talent profiles enriched" },
]

export const features = [
  {
    icon: Radar,
    title: "Autonomous sourcing",
    blurb:
      "Grow scans 11M+ enriched profiles, ranks fit against your role, and surfaces warm candidates before your competitors even post.",
  },
  {
    icon: Brain,
    title: "AI screening that reasons",
    blurb:
      "Structured interviews, skills assessments, and resume reasoning in one pass — with transparent scoring you can defend.",
  },
  {
    icon: Workflow,
    title: "Pipeline on autopilot",
    blurb:
      "Personalized outreach, scheduling, and nudges run themselves. Recruiters step in only where human judgment moves the needle.",
  },
  {
    icon: ShieldCheck,
    title: "Bias-audited & compliant",
    blurb:
      "EEOC-aware models, full audit trails, and PII controls. Every decision is explainable and SOC 2 Type II covered.",
  },
  {
    icon: Sparkles,
    title: "Candidate experience",
    blurb:
      "Sub-minute replies, real status visibility, and respectful nudges keep top talent engaged from first touch to offer.",
  },
  {
    icon: BarChart3,
    title: "Hiring intelligence",
    blurb:
      "Live funnel analytics, source ROI, and forecast models tell you exactly where to invest your next hire.",
  },
]

export const steps = [
  {
    no: "01",
    title: "Connect your stack",
    blurb:
      "Sync your ATS, calendars, and job reqs in minutes. Grow maps your roles and learns your bar instantly.",
  },
  {
    no: "02",
    title: "Let the agents work",
    blurb:
      "Sourcing, screening, and outreach agents run around the clock, building a ranked, qualified pipeline for every role.",
  },
  {
    no: "03",
    title: "Hire with confidence",
    blurb:
      "Review only the strongest matches, with explainable scores and full context — then move to offer in record time.",
  },
]

export const logos = [
  "Northwind",
  "Vertex",
  "Lumio",
  "Aperture",
  "Cobalt",
  "Helix",
  "Meridian",
  "Quanta",
]

export const tiers = [
  {
    name: "Starter",
    blurb: "For lean teams making their first AI hires.",
    monthly: 99,
    yearly: 990,
    featured: false,
    perks: [
      "Up to 5 active roles",
      "Autonomous sourcing",
      "AI resume screening",
      "ATS sync (1 integration)",
      "Email support",
    ],
  },
  {
    name: "Scale",
    blurb: "For growing talent teams hiring at speed.",
    monthly: 349,
    yearly: 3490,
    featured: true,
    perks: [
      "Unlimited active roles",
      "Sourcing + screening agents",
      "Automated outreach & scheduling",
      "Bias auditing & audit trails",
      "Hiring intelligence dashboard",
      "Priority support",
    ],
  },
  {
    name: "Enterprise",
    blurb: "For global orgs with security & scale needs.",
    monthly: 0,
    yearly: 0,
    featured: false,
    perks: [
      "Everything in Scale",
      "SSO / SCIM & SOC 2 Type II",
      "Custom models & data residency",
      "Dedicated solutions engineer",
      "SLA & 24/7 support",
    ],
  },
]

export const faqs = [
  {
    q: "What does Grow actually automate?",
    a: "Grow runs the repetitive, high-volume work of hiring — sourcing candidates, screening and scoring them, sending personalized outreach, and scheduling — while your recruiters focus on relationships and final decisions.",
  },
  {
    q: "How does Grow avoid biased decisions?",
    a: "Models are continuously bias-audited against EEOC guidelines, every score is explainable, and full audit trails let you review and override any decision. PII is access-controlled and never used to train shared models.",
  },
  {
    q: "Will it work with our ATS?",
    a: "Yes. Grow integrates with Greenhouse, Lever, Workday, Ashby, and most major systems. Setup is a guided sync that maps your existing roles and stages in minutes.",
  },
  {
    q: "Is our candidate data secure?",
    a: "Grow is SOC 2 Type II compliant with encryption in transit and at rest, SSO/SCIM on Enterprise, and configurable data residency. You stay the data controller at all times.",
  },
  {
    q: "How fast can we get started?",
    a: "Most teams are live the same day. Connect your stack, set your bar, and the agents begin building a ranked pipeline within hours.",
  },
]
