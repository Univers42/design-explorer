import {
  ShieldCheck,
  Gauge,
  Layers,
  Globe2,
  Lock,
  GitBranch,
} from "lucide-react"

export const navItems = [
  { label: "Technology", href: "#technology" },
  { label: "Security", href: "#security" },
  { label: "Capacity", href: "#capacity" },
  { label: "Operations", href: "#operations" },
]

export const features = [
  {
    icon: Layers,
    title: "Layered capacity pools",
    body: "Stack hot, warm and cold tiers in one workspace. Promote or demote data between planes without re-architecting your apps.",
  },
  {
    icon: Gauge,
    title: "Predictable throughput",
    body: "Reserved IOPS and committed bandwidth per pool. No noisy-neighbour surprises — your throughput floor is contractual.",
  },
  {
    icon: ShieldCheck,
    title: "Encrypted by default",
    body: "AES-256 at rest, TLS 1.3 in flight, and customer-managed keys. Every object is sealed before it ever lands on disk.",
  },
  {
    icon: Globe2,
    title: "Region-pinned residency",
    body: "Pin pools to eu-central, us-east or ap-south. Data never leaves the geography you choose — provable, auditable, enforced.",
  },
  {
    icon: GitBranch,
    title: "Versioned collaboration",
    body: "Branchable object versions with immutable history. Roll back a workspace to any point without a support ticket.",
  },
  {
    icon: Lock,
    title: "Zero-trust access",
    body: "Per-pool scoped tokens, short-lived credentials and policy-as-code. Least privilege is the default, not a setting.",
  },
]

export const capacityStats = [
  { value: "8 PiB", label: "Provisioned per workspace" },
  { value: "99.999%", label: "Durability SLA" },
  { value: "<12 ms", label: "Median read latency" },
  { value: "31", label: "Edge regions" },
]

export const operationsSteps = [
  {
    step: "01",
    title: "Provision a pool",
    body: "One CLI call or API request spins up an encrypted-fast pool with quota, region and policy attached in seconds.",
  },
  {
    step: "02",
    title: "Attach your systems",
    body: "S3-compatible endpoints, native SDKs and POSIX mounts. Point existing services at Nimbus Grid with zero rewrites.",
  },
  {
    step: "03",
    title: "Layer & observe",
    body: "Tier data across depth planes, watch live throughput dashboards and let lifecycle policies move bytes automatically.",
  },
]

export const pricing = [
  {
    name: "Starter",
    price: "$0.018",
    unit: "/ GiB · month",
    tagline: "For teams onboarding their first workloads.",
    features: [
      "Up to 50 TiB provisioned",
      "Encrypted-fast tier",
      "1 region",
      "Standard support",
    ],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Scale",
    price: "$0.012",
    unit: "/ GiB · month",
    tagline: "Predictable throughput for production systems.",
    features: [
      "Up to 2 PiB provisioned",
      "Hot · warm · cold tiers",
      "Multi-region residency",
      "Reserved IOPS & bandwidth",
      "Priority support",
    ],
    cta: "Get started",
    featured: true,
  },
  {
    name: "Grid",
    price: "Custom",
    unit: "committed capacity",
    tagline: "For enterprises with sovereign requirements.",
    features: [
      "Unlimited provisioned capacity",
      "Customer-managed keys",
      "Dedicated edge regions",
      "Policy-as-code & audit export",
      "24/7 named engineers",
    ],
    cta: "Talk to sales",
    featured: false,
  },
]

export const faqs = [
  {
    q: "Is Nimbus Grid S3-compatible?",
    a: "Yes. Every pool exposes an S3-compatible endpoint alongside native SDKs and POSIX mounts, so existing tooling works without changes.",
  },
  {
    q: "How is data encrypted?",
    a: "Objects are sealed with AES-256 at rest and TLS 1.3 in transit. You can bring your own keys via customer-managed key integration on Scale and Grid.",
  },
  {
    q: "Can I pin data to a region?",
    a: "Pools are region-pinned at creation. Data, including replicas, never leaves the geography you select — and residency is auditable.",
  },
  {
    q: "What does 'predictable throughput' mean?",
    a: "Every pool can reserve IOPS and bandwidth. Your throughput floor is contractual, so background workloads never starve your production traffic.",
  },
  {
    q: "How fast is provisioning?",
    a: "A single CLI command or API call provisions an encrypted pool with quota, region and policy attached in seconds — no tickets, no waiting.",
  },
]
