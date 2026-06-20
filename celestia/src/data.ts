import {
  Satellite,
  Radar,
  Orbit,
  Telescope,
  Rocket,
  Activity,
  Globe2,
  Gauge,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "MISSION", href: "#mission" },
  { label: "SYSTEMS", href: "#systems" },
  { label: "FLEET", href: "#fleet" },
  { label: "PLANS", href: "#plans" },
  { label: "COMMS", href: "#comms" },
]

export const TELEMETRY = [
  { label: "OBJECTS TRACKED", value: "48,201", unit: "OBJ" },
  { label: "GROUND STATIONS", value: "37", unit: "NET" },
  { label: "UPLINK LATENCY", value: "11.4", unit: "MS" },
  { label: "DATA INGEST", value: "2.7", unit: "TB/S" },
]

export const FEATURES = [
  {
    icon: Satellite,
    code: "SYS-01",
    title: "Orbital Tracking",
    desc: "Resolve the position and vector of any catalogued object with sub-kilometer precision, refreshed at 10 Hz from a global sensor mesh.",
  },
  {
    icon: Radar,
    code: "SYS-02",
    title: "Deep-Space Radar",
    desc: "Phased-array returns fused into a single situational picture. Conjunction alerts fire the moment two tracks cross a risk threshold.",
  },
  {
    icon: Orbit,
    code: "SYS-03",
    title: "Trajectory Planning",
    desc: "Lambert solvers and N-body propagation in the browser. Design transfer windows and burn schedules without leaving the console.",
  },
  {
    icon: Telescope,
    code: "SYS-04",
    title: "Live Observation",
    desc: "Slew partner observatories on demand and stream calibrated frames straight into your timeline for verification.",
  },
  {
    icon: Activity,
    code: "SYS-05",
    title: "Telemetry Stream",
    desc: "Decode raw downlink packets into named channels with anomaly flags, all under 12 ms of end-to-end latency.",
  },
  {
    icon: Globe2,
    code: "SYS-06",
    title: "Coverage Modeling",
    desc: "Project ground footprints and revisit times across any constellation to find the gaps before your customers do.",
  },
]

export const FLEET = [
  {
    code: "CEL-7 ARGUS",
    type: "OBSERVATION",
    status: "NOMINAL",
    altitude: "612 KM",
    incl: "97.4°",
    metric: 92,
  },
  {
    code: "CEL-4 VANGUARD",
    type: "RELAY",
    status: "NOMINAL",
    altitude: "35,786 KM",
    incl: "0.1°",
    metric: 78,
  },
  {
    code: "CEL-9 HORIZON",
    type: "DEEP SPACE",
    status: "TRANSFER",
    altitude: "1.4 AU",
    incl: "N/A",
    metric: 64,
  },
]

export const PLANS = [
  {
    name: "OBSERVER",
    code: "TIER-01",
    price: "0",
    tagline: "Single-operator situational awareness.",
    features: [
      "Track up to 250 objects",
      "1 Hz telemetry refresh",
      "7-day track history",
      "Community ground stations",
    ],
    icon: Telescope,
    featured: false,
  },
  {
    name: "MISSION",
    code: "TIER-02",
    price: "390",
    tagline: "Operational control for active fleets.",
    features: [
      "Unlimited object tracking",
      "10 Hz telemetry + anomaly flags",
      "Trajectory planning suite",
      "Priority ground-station mesh",
      "Conjunction alerting",
    ],
    icon: Rocket,
    featured: true,
  },
  {
    name: "COMMAND",
    code: "TIER-03",
    price: "Custom",
    tagline: "Dedicated infrastructure at scale.",
    features: [
      "Private sensor integration",
      "On-prem data plane",
      "Custom propagators & solvers",
      "24/7 mission support crew",
      "SLA-backed uplink",
    ],
    icon: Gauge,
    featured: false,
  },
]

export const FAQS = [
  {
    q: "Where does the tracking data come from?",
    a: "CELESTIA fuses public catalogues with a global mesh of partner phased-array radars and optical observatories. Tracks are reconciled in real time and tagged with their source and confidence interval.",
  },
  {
    q: "Can I integrate my own ground station?",
    a: "Yes. COMMAND-tier operators can register private sensors over our gRPC ingest API. Once calibrated, your returns are fused into the shared situational picture with full attribution.",
  },
  {
    q: "How low is the telemetry latency really?",
    a: "End-to-end decode latency averages 11.4 ms on the MISSION tier, measured from downlink packet receipt to channel availability in the console. Latency budgets are published per ground station.",
  },
  {
    q: "Is trajectory planning physically accurate?",
    a: "Propagation uses SGP4 for near-Earth tracks and full N-body integration for cislunar and interplanetary work, with perturbations from solar radiation pressure and major bodies included.",
  },
  {
    q: "Do you support deep-space missions?",
    a: "CELESTIA tracks objects out to several AU. Deep-space assets stream over the relay constellation with store-and-forward buffering during occultation windows.",
  },
]
