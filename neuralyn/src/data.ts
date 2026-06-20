import {
  Activity,
  BrainCircuit,
  GitCompareArrows,
  LineChart,
  ShieldCheck,
  Sparkles,
} from "lucide-react"

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "Showcase", href: "#showcase" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export const features = [
  {
    icon: BrainCircuit,
    title: "Neural signal detection",
    body: "Our models surface the metrics that actually move the needle — and quietly mute the noise that doesn't.",
  },
  {
    icon: LineChart,
    title: "Live goal tracking",
    body: "Track metrics, goals, and progress in real time with forecasts that adapt the moment your data shifts.",
  },
  {
    icon: GitCompareArrows,
    title: "Cohort comparisons",
    body: "Slice any segment against another in one click. Aurora-grade visuals make differences impossible to miss.",
  },
  {
    icon: Sparkles,
    title: "Insight narratives",
    body: "Every chart ships with a plain-language explanation, written by Neuralyn the instant the number changes.",
  },
  {
    icon: ShieldCheck,
    title: "SOC 2 + private compute",
    body: "Your data never trains shared models. Encrypted at rest, isolated at runtime, audited continuously.",
  },
  {
    icon: Activity,
    title: "Anomaly autopilot",
    body: "Drift, spikes, and silent failures get caught and routed to the right owner before they become incidents.",
  },
]

export const stats = [
  { value: "4.2B", label: "events processed daily" },
  { value: "120ms", label: "median query latency" },
  { value: "99.99%", label: "uptime SLA" },
  { value: "9,400+", label: "teams onboarded" },
]

export const showcase = [
  {
    title: "Revenue overview",
    body: "One canvas for MRR, expansion, churn and net-new — recolored as a living aurora so trends read at a glance.",
    tag: "Finance",
  },
  {
    title: "Product funnels",
    body: "Watch activation flow through every step with predicted drop-off shaded in iridescent gradients.",
    tag: "Product",
  },
  {
    title: "Neural forecasts",
    body: "Probabilistic projections with confidence bands that morph in color as certainty rises and falls.",
    tag: "AI",
  },
]

export const pricing = [
  {
    name: "Spark",
    price: "$0",
    cadence: "/mo",
    tagline: "For solo builders mapping their first metrics.",
    features: [
      "3 live dashboards",
      "7-day data history",
      "Weekly insight digest",
      "Community support",
    ],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Aurora",
    price: "$48",
    cadence: "/mo",
    tagline: "For growing teams that live in their data.",
    features: [
      "Unlimited dashboards",
      "Neural forecasts + narratives",
      "Anomaly autopilot",
      "Cohort comparisons",
      "Priority support",
    ],
    cta: "Get started for free",
    featured: true,
  },
  {
    name: "Nebula",
    price: "Custom",
    cadence: "",
    tagline: "For enterprises with private-compute requirements.",
    features: [
      "Private model compute",
      "SOC 2 + SSO/SAML",
      "Dedicated success engineer",
      "Custom data residency",
      "99.99% uptime SLA",
    ],
    cta: "Talk to sales",
    featured: false,
  },
]

export const faqs = [
  {
    q: "How does Neuralyn's neural engine actually work?",
    a: "We continuously model your historical metrics to learn what 'normal' looks like for every series. From there we forecast, detect anomalies, and write short narratives explaining each change — all without you writing a single query.",
  },
  {
    q: "Can I connect my existing data sources?",
    a: "Yes. Neuralyn ships with native connectors for warehouses (Snowflake, BigQuery, Redshift), product analytics, billing, and 50+ SaaS tools. Anything else can stream in through our ingestion API.",
  },
  {
    q: "Is my data used to train shared models?",
    a: "Never. On Nebula your data is processed in isolated private compute, and across all plans your data is never used to train models that other customers can access.",
  },
  {
    q: "What does setup look like?",
    a: "Most teams are live in under ten minutes: connect a source, pick the metrics that matter, and Neuralyn auto-builds your first aurora dashboard with forecasts already running.",
  },
  {
    q: "Do you offer a free trial of paid features?",
    a: "Every new workspace gets 14 days of the Aurora plan, no card required. When the trial ends you drop to the free Spark plan automatically — nothing breaks.",
  },
]
