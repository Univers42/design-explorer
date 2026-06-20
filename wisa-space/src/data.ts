import {
  Satellite,
  Orbit,
  Radar,
  Layers3,
  Globe2,
  Sparkles,
  Gauge,
  ShieldCheck,
  Workflow,
} from "lucide-react"

export const nav = [
  { label: "Platform", href: "#platform" },
  { label: "Spaces", href: "#spaces" },
  { label: "Telemetry", href: "#telemetry" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export const features = [
  {
    icon: Satellite,
    title: "Constellation Control",
    body: "Command entire satellite fleets from a single floating workspace. Pin live craft to your field of view and adjust orbits with a glance.",
    accent: "#2e8bff",
  },
  {
    icon: Radar,
    title: "Spatial Telemetry",
    body: "Sensor streams render as depth-layered glass panels you can pull closer, push back, or stack — data with a sense of place.",
    accent: "#5ad1ff",
  },
  {
    icon: Globe2,
    title: "Mission Globe",
    body: "A volumetric Earth at the center of the room. Trace ground tracks, footprints and pass windows in real, navigable 3D space.",
    accent: "#57f2c8",
  },
  {
    icon: Workflow,
    title: "Gesture Ops",
    body: "Schedule burns, downlinks and maneuvers with gaze + pinch. No menus to hunt — the controls float where you look.",
    accent: "#9d7bff",
  },
  {
    icon: ShieldCheck,
    title: "Flight-Grade Safety",
    body: "Conjunction alerts, anomaly playback and undo-anything timelines keep every spacecraft inside its safe envelope.",
    accent: "#2e8bff",
  },
  {
    icon: Gauge,
    title: "Sub-Second Sync",
    body: "Edge relays keep your spatial twin within 400ms of ground truth, so what you see floating is what's really up there.",
    accent: "#5ad1ff",
  },
]

export const spaces = [
  {
    tag: "Workspace",
    title: "Operations Deck",
    body: "Lay out windows around you — fleet health, weather, downlink queue — and they stay anchored in space between sessions.",
    icon: Layers3,
  },
  {
    tag: "Workspace",
    title: "Orbit Studio",
    body: "Design and rehearse maneuvers against a live propagator. Scrub the timeline and watch the constellation respond.",
    icon: Orbit,
  },
  {
    tag: "Workspace",
    title: "Discovery Lab",
    body: "Drop in imagery and let WISA's models surface anomalies, then share an annotated spatial scene with your crew.",
    icon: Sparkles,
  },
]

export const telemetry = [
  { label: "Active craft tracked", value: "1,284" },
  { label: "Avg. sync latency", value: "412ms" },
  { label: "Pass windows / day", value: "9.6k" },
  { label: "Uptime, ground segment", value: "99.99%" },
]

export const pricing = [
  {
    name: "Explorer",
    price: "$0",
    period: "/ forever",
    desc: "For students and solo researchers reaching for orbit.",
    features: [
      "1 spatial workspace",
      "Up to 3 tracked craft",
      "2D + glass telemetry panels",
      "Community support",
    ],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Mission",
    price: "$489",
    period: "/ month",
    desc: "For operating teams flying real constellations.",
    features: [
      "Unlimited spatial workspaces",
      "Up to 120 tracked craft",
      "Volumetric Mission Globe",
      "Gesture ops + conjunction alerts",
      "Priority ground-segment sync",
    ],
    cta: "Launch a trial",
    featured: true,
  },
  {
    name: "Frontier",
    price: "Custom",
    period: "",
    desc: "For agencies and primes running mission-critical fleets.",
    features: [
      "Everything in Mission",
      "Private edge relays",
      "On-prem spatial twin",
      "Flight-grade SLA + SSO",
      "Dedicated mission engineer",
    ],
    cta: "Talk to us",
    featured: false,
  },
]

export const faqs = [
  {
    q: "Do I need a headset to use WISA?",
    a: "No. WISA's spatial workspace runs beautifully on Vision Pro and other XR headsets, but every floating window also works on the desktop and on the web — the depth, glass and gaze-hover cues translate down gracefully.",
  },
  {
    q: "Where does the telemetry come from?",
    a: "WISA ingests from your existing ground stations, commercial relay networks and public catalogs over our edge layer, normalizing everything into a single spatial twin synced within roughly 400ms of ground truth.",
  },
  {
    q: "Is it safe for live flight operations?",
    a: "Yes. WISA is built for flight-grade workflows: conjunction screening, anomaly playback, granular permissions and an undo-anything timeline so no maneuver is ever a point of no return.",
  },
  {
    q: "Can my whole crew share a spatial scene?",
    a: "Absolutely. Workspaces are collaborative — anchor windows, annotate the Mission Globe and invite your team into the same room, whether they're in a headset, on a laptop, or in the browser.",
  },
  {
    q: "What does onboarding look like?",
    a: "Mission and Frontier plans include guided setup with a WISA mission engineer who connects your data sources and helps lay out your first operations deck — most teams are flying inside a week.",
  },
]
