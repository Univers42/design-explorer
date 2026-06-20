import {
  Wand2,
  Network,
  FolderTree,
  Layers,
  Gauge,
  ShieldCheck,
} from "lucide-react"

export const SYSTEMS = [
  {
    id: "SYS-01",
    icon: Wand2,
    title: "Smart Prompt Suggestions",
    desc: "An on-board language model rewrites and expands your prompt in real time, surfacing the lighting, lens and style tokens that move the needle.",
    metrics: [
      { k: "TOKENS", v: "+38%" },
      { k: "LATENCY", v: "120ms" },
    ],
    accent: "cyan" as const,
  },
  {
    id: "SYS-02",
    icon: Network,
    title: "API Access",
    desc: "Stream renders straight into your pipeline over a typed REST + WebSocket API. Batch, queue, and webhook callbacks come standard.",
    metrics: [
      { k: "UPTIME", v: "99.98%" },
      { k: "REGIONS", v: "07" },
    ],
    accent: "lime" as const,
  },
  {
    id: "SYS-03",
    icon: FolderTree,
    title: "Project Library",
    desc: "Every frame is versioned with its full seed, sampler and CFG signature. Search by prompt, fork a render, or roll back the latent state.",
    metrics: [
      { k: "ASSETS", v: "∞" },
      { k: "HISTORY", v: "FULL" },
    ],
    accent: "amber" as const,
  },
  {
    id: "SYS-04",
    icon: Layers,
    title: "Layered Control",
    desc: "ControlNet, inpaint masks and depth maps exposed as first-class HUD layers — composite multiple guidance signals on a single canvas.",
    metrics: [
      { k: "LAYERS", v: "12" },
      { k: "MASKS", v: "LIVE" },
    ],
    accent: "cyan" as const,
  },
  {
    id: "SYS-05",
    icon: Gauge,
    title: "Realtime Telemetry",
    desc: "Watch VRAM, step count and denoise curves stream live as the model thinks. Abort, re-seed or fork mid-render without losing buffer state.",
    metrics: [
      { k: "FPS", v: "60" },
      { k: "SIGNALS", v: "24" },
    ],
    accent: "lime" as const,
  },
  {
    id: "SYS-06",
    icon: ShieldCheck,
    title: "Provenance & Safety",
    desc: "C2PA content credentials are embedded on export, with policy filters and an audit trail traceable down to the exact latent seed.",
    metrics: [
      { k: "C2PA", v: "ON" },
      { k: "AUDIT", v: "100%" },
    ],
    accent: "amber" as const,
  },
]

export const GALLERY = [
  { tag: "CINEMATIC", seed: 102934, hue: 196, label: "neon megacity / dusk" },
  { tag: "PORTRAIT", seed: 778201, hue: 315, label: "android oracle" },
  { tag: "CONCEPT", seed: 330517, hue: 28, label: "orbital drydock" },
  { tag: "NATURE", seed: 540122, hue: 142, label: "bioluminescent reef" },
  { tag: "PRODUCT", seed: 661845, hue: 210, label: "titanium chassis" },
  { tag: "ABSTRACT", seed: 920338, hue: 268, label: "latent bloom" },
]

export const PLANS = [
  {
    name: "RECON",
    price: "0",
    unit: "/mo",
    tagline: "Boot the console.",
    accent: "muted" as const,
    cta: "Deploy Free",
    featured: false,
    specs: [
      "150 renders / month",
      "768×768 max resolution",
      "FORGE-Lite model core",
      "Community render queue",
      "Watermarked exports",
    ],
  },
  {
    name: "OPERATOR",
    price: "29",
    unit: "/mo",
    tagline: "Full HUD, full throttle.",
    accent: "cyan" as const,
    cta: "Engage Operator",
    featured: true,
    specs: [
      "5,000 renders / month",
      "2048×2048 + upscale",
      "FORGE-XL v3 model core",
      "Priority GPU lane",
      "API + WebSocket access",
      "Layered ControlNet stack",
    ],
  },
  {
    name: "COMMAND",
    price: "—",
    unit: "custom",
    tagline: "Cluster-scale synthesis.",
    accent: "amber" as const,
    cta: "Contact Command",
    featured: false,
    specs: [
      "Unlimited render volume",
      "Dedicated GPU cluster",
      "Private model fine-tunes",
      "SSO + audit logging",
      "On-prem / VPC deploy",
      "24/7 mission support",
    ],
  },
]

export const FAQS = [
  {
    q: "What resolution can NOVA//FORGE output?",
    a: "Up to 2048×2048 natively on Operator, with a non-destructive latent upscaler that pushes clean frames to 4K. Command tier removes the cap for cluster-scale batches.",
  },
  {
    q: "Is every render reproducible?",
    a: "Yes. Each frame stores its full signature — seed, sampler, CFG, step count and model hash — so you can re-run, fork or roll back any image exactly from the Project Library.",
  },
  {
    q: "Can I call the generator from my own app?",
    a: "Operator and Command tiers ship a typed REST + WebSocket API with batch queuing and webhook callbacks. SDKs are available for TypeScript and Python.",
  },
  {
    q: "How do you handle content provenance?",
    a: "Exports embed C2PA content credentials and pass through configurable policy filters. Every action is written to a tamper-evident audit trail tied to the latent seed.",
  },
  {
    q: "Do you train on my prompts or images?",
    a: "No. Your prompts, renders and uploads stay private and are never used to train shared models. Private fine-tunes on Command run in an isolated environment.",
  },
]
