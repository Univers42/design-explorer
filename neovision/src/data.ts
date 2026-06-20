import {
  Boxes,
  Cpu,
  Eye,
  Gauge,
  Globe,
  Layers,
  Lock,
  Network,
  Sparkles,
  Workflow,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "Vision", href: "#vision" },
  { label: "Platform", href: "#platform" },
  { label: "Showcase", href: "#showcase" },
  { label: "Specs", href: "#specs" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export const STATS = [
  { value: "47.2%", label: "lower latency" },
  { value: "120 fps", label: "render target" },
  { value: "20+", label: "spatial sensors" },
  { value: "8K", label: "per eye" },
]

// Bento grid — key features (varied span sizes)
export const FEATURES = [
  {
    icon: Eye,
    title: "Vision Engine",
    body: "A real-time neural renderer that turns raw sensor data into hyper-realistic environments at 120 fps.",
    span: "md:col-span-2 md:row-span-2",
    accent: "gold",
  },
  {
    icon: Cpu,
    title: "Neo Silicon",
    body: "Custom 3nm spatial co-processor with on-device inference and zero cloud round-trips.",
    span: "",
    accent: "violet",
  },
  {
    icon: Network,
    title: "Mesh Sync",
    body: "Sub-frame multiplayer presence across rooms, cities, and continents.",
    span: "",
    accent: "violet",
  },
  {
    icon: Sparkles,
    title: "AI Avatars",
    body: "Drive lifelike, AI-piloted avatars that read intent and respond in milliseconds.",
    span: "md:col-span-2",
    accent: "gold",
  },
  {
    icon: Lock,
    title: "Private by design",
    body: "Spatial data never leaves the device unencrypted. You own the room.",
    span: "",
    accent: "violet",
  },
]

// Detail / capability cards
export const CAPABILITIES = [
  {
    icon: Layers,
    title: "Spatial layers",
    body: "Compose worlds from infinite stacked layers — geometry, light, audio, and logic — edited live.",
  },
  {
    icon: Workflow,
    title: "Vision Studio",
    body: "A node-based studio to script environments, behaviors, and AI agents without writing a renderer.",
  },
  {
    icon: Globe,
    title: "Anywhere portals",
    body: "Open a portal from any surface into any environment, shared instantly with your team.",
  },
  {
    icon: Boxes,
    title: "Asset fabric",
    body: "Stream petabyte asset libraries with predictive prefetch so worlds never pop in.",
  },
  {
    icon: Gauge,
    title: "Adaptive fidelity",
    body: "Foveated rendering scales detail to where you look, holding a steady frame budget.",
  },
  {
    icon: Network,
    title: "Open protocol",
    body: "NeoLink is an open spatial transport — bring your own headset, sensors, and clients.",
  },
]

// Tech specs
export const SPECS = [
  { k: "Display", v: "Dual micro-OLED, 8K per eye" },
  { k: "Refresh", v: "120 Hz, foveated" },
  { k: "Field of view", v: "118° horizontal" },
  { k: "Latency", v: "8 ms motion-to-photon" },
  { k: "Compute", v: "Neo Silicon NS-3, 3nm" },
  { k: "Tracking", v: "20+ sensor fusion, 6DoF" },
  { k: "Audio", v: "Spatial beamforming, 6 mics" },
  { k: "Battery", v: "4.5 h active, swappable" },
]

export const PRICING = [
  {
    name: "Explorer",
    price: "$0",
    period: "/forever",
    tagline: "For makers exploring spatial computing.",
    features: [
      "Vision Studio (single seat)",
      "1 published environment",
      "Community asset fabric",
      "720p render export",
    ],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Studio",
    price: "$49",
    period: "/mo",
    tagline: "For teams shipping production worlds.",
    features: [
      "Everything in Explorer",
      "Unlimited environments",
      "Mesh Sync multiplayer (50 seats)",
      "8K render export & priority queue",
      "AI avatar toolkit",
    ],
    cta: "Start 14-day trial",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    tagline: "For organizations at planet scale.",
    features: [
      "Everything in Studio",
      "Dedicated NeoLink cluster",
      "On-prem & sovereign data",
      "SSO, audit logs, SLAs",
      "Solutions engineering",
    ],
    cta: "Talk to sales",
    featured: false,
  },
]

export const FAQS = [
  {
    q: "What exactly is NeoVision?",
    a: "NeoVision is a spatial computing platform — a vision engine, custom silicon, and a creative studio that let you build and inhabit hyper-realistic virtual environments with AI-driven avatars.",
  },
  {
    q: "Do I need special hardware to start?",
    a: "No. You can design and preview entire worlds in Vision Studio from any modern browser. Hardware unlocks full immersion, but the creative workflow is device-agnostic.",
  },
  {
    q: "How does it stay so low-latency?",
    a: "Inference runs on-device via Neo Silicon, so there are no cloud round-trips. Foveated, adaptive-fidelity rendering keeps a steady 8 ms motion-to-photon budget.",
  },
  {
    q: "Is my spatial data private?",
    a: "Yes. Spatial data is encrypted on-device and never leaves unencrypted. Enterprise plans add on-prem and sovereign-data deployment.",
  },
  {
    q: "Can I bring my own headset?",
    a: "NeoLink is an open spatial transport protocol. Bring your own headset, sensors, and clients — or use the NeoVision reference hardware.",
  },
]

// Pexels avatar photos referenced in the spec (stable IDs)
export const AVATARS = [415829, 1222271, 1239291, 2379004].map(
  (id) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&fit=crop`,
)
