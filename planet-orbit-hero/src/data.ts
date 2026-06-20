import {
  Orbit,
  Satellite,
  Radar,
  Globe2,
  Gauge,
  ShieldCheck,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "Mission", href: "#mission" },
  { label: "Telemetry", href: "#telemetry" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export const BRANDS = [
  "Helios",
  "Nimbus",
  "Vega",
  "Orion",
  "Pulsar",
  "Andromeda",
]

export const FEATURES = [
  {
    icon: Orbit,
    title: "Precision Orbital Sync",
    body: "Lock every satellite to a sub-millisecond shared clock and watch your constellation move as one organism across the night sky.",
  },
  {
    icon: Radar,
    title: "Real-Time Telemetry",
    body: "Stream attitude, thermal and power data with cinematic dashboards built for mission control rooms and 4K wall displays.",
  },
  {
    icon: Satellite,
    title: "Autonomous Maneuvers",
    body: "Collision-avoidance and station-keeping burns execute themselves. You set the intent; the constellation does the math.",
  },
  {
    icon: Globe2,
    title: "Global Ground Network",
    body: "Forty-one ground stations across six continents keep your downlink window open from anywhere on the planet.",
  },
  {
    icon: Gauge,
    title: "Sub-Second Latency",
    body: "Edge-routed command paths deliver maneuver commands in under 900ms — from console keypress to thruster ignition.",
  },
  {
    icon: ShieldCheck,
    title: "Hardened by Default",
    body: "AES-256 uplink encryption, signed command frames and air-gapped key custody. Defense-grade, out of the box.",
  },
]

export const STATS = [
  { value: "248", label: "Satellites in flight" },
  { value: "99.998%", label: "Uplink availability" },
  { value: "41", label: "Ground stations" },
  { value: "<900ms", label: "Command latency" },
]

export const TELEMETRY = [
  { label: "Altitude", value: "547.2 km", trend: "+0.4" },
  { label: "Velocity", value: "7.58 km/s", trend: "nominal" },
  { label: "Battery", value: "98.4%", trend: "charging" },
  { label: "Signal", value: "−72 dBm", trend: "strong" },
]

export const PRICING = [
  {
    name: "Probe",
    price: "$0",
    cadence: "/ forever",
    blurb: "For students and solo builders tracking a single CubeSat.",
    features: ["1 satellite slot", "Public ground passes", "Community support", "7-day telemetry history"],
    cta: "Start tracking",
    featured: false,
  },
  {
    name: "Constellation",
    price: "$1,290",
    cadence: "/ month",
    blurb: "For mission teams flying production fleets in real time.",
    features: [
      "Up to 48 satellites",
      "Priority ground network",
      "Autonomous maneuvers",
      "Unlimited telemetry history",
      "24/7 mission support",
    ],
    cta: "Launch mission",
    featured: true,
  },
  {
    name: "Deep Space",
    price: "Custom",
    cadence: "",
    blurb: "For agencies and defense programs at planetary scale.",
    features: ["Unlimited satellites", "Dedicated ground slots", "On-prem command core", "SLA + compliance", "Named flight engineer"],
    cta: "Contact mission ops",
    featured: false,
  },
]

export const FAQS = [
  {
    q: "How quickly can I onboard an existing fleet?",
    a: "Most teams import their TLE sets and have live telemetry flowing within an afternoon. Our flight engineers handle the ground-station handshake for you.",
  },
  {
    q: "Do you support autonomous collision avoidance?",
    a: "Yes. Planet Orbit ingests conjunction data messages from the 18th Space Defense Squadron and plans avoidance burns automatically, with human-in-the-loop approval on every Constellation plan.",
  },
  {
    q: "What ground stations do you operate?",
    a: "Forty-one stations across six continents, in S, X and Ka bands, with priority scheduling for Constellation and Deep Space customers.",
  },
  {
    q: "Is my command link secure?",
    a: "Every uplink frame is AES-256 encrypted and cryptographically signed. Key custody is air-gapped and audited to defense-grade standards.",
  },
  {
    q: "Can I try it before committing to a mission plan?",
    a: "Absolutely. The Probe tier is free forever and tracks a single satellite with public ground passes — no card required.",
  },
]
