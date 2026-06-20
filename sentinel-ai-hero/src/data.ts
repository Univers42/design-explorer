import {
  ScanEye,
  ShieldCheck,
  Radar,
  Fingerprint,
  Activity,
  Lock,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Platform", href: "#platform" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
]

export const STATS = [
  { value: "0.8s", label: "Threat-to-alert latency" },
  { value: "99.99%", label: "Detection uptime" },
  { value: "4 days", label: "Avg. deployment time" },
  { value: "180+", label: "Sites under watch" },
]

export const FEATURES = [
  {
    icon: ScanEye,
    title: "Autonomous Vision",
    body: "Computer-vision models classify intrusions, loitering and anomalies frame-by-frame — no human triage required.",
  },
  {
    icon: Radar,
    title: "Perimeter Mesh",
    body: "Fuse cameras, LiDAR and motion sensors into one live perimeter map with sub-second event correlation.",
  },
  {
    icon: Fingerprint,
    title: "Zero-Trust Access",
    body: "Biometric + token gating on every door and rack. Every grant is logged, signed and replayable.",
  },
  {
    icon: Activity,
    title: "Live Response",
    body: "Verified threats escalate to a 24/7 operations cell with automated lockdown and dispatch playbooks.",
  },
  {
    icon: Lock,
    title: "Hardened Edge",
    body: "On-prem inference boxes run encrypted, air-gap capable, and keep working if the uplink drops.",
  },
  {
    icon: ShieldCheck,
    title: "Compliance Ready",
    body: "SOC 2, ISO 27001 and GDPR evidence generated continuously — exports in a click for any audit.",
  },
]

export const PLATFORM_TABS = [
  {
    id: "detect",
    label: "Detect",
    heading: "See the threat before it moves.",
    body: "Sentinel ingests every feed, runs real-time inference at the edge, and splits signal from noise. Anomalies surface in a single timeline with confidence scores and replay.",
    points: [
      "Multi-camera object & behavior tracking",
      "False-alarm suppression down to <2%",
      "Edge inference, cloud-grade accuracy",
    ],
  },
  {
    id: "decide",
    label: "Decide",
    heading: "Policy that thinks for itself.",
    body: "Define what matters once. Sentinel applies your rules across every site, escalates only verified events, and keeps an immutable decision log for every action taken.",
    points: [
      "Custom escalation playbooks",
      "Risk scoring per zone and asset",
      "Immutable, signed audit trail",
    ],
  },
  {
    id: "defend",
    label: "Defend",
    heading: "Lock it down in milliseconds.",
    body: "When a threat is confirmed, Sentinel triggers door locks, alarms and dispatch automatically — then hands a complete incident packet to your responders.",
    points: [
      "Automated lockdown & alarm triggers",
      "24/7 monitored response cell",
      "Full incident packet on handoff",
    ],
  },
]

export const PRICING = [
  {
    name: "Watch",
    price: "$1,200",
    cadence: "/site / mo",
    tagline: "Single-site monitoring",
    features: [
      "Up to 16 camera feeds",
      "Autonomous vision detection",
      "Cloud event timeline",
      "Email & SMS alerts",
    ],
    cta: "Start watching",
    featured: false,
  },
  {
    name: "Sentinel",
    price: "$4,800",
    cadence: "/site / mo",
    tagline: "Full AI defense stack",
    features: [
      "Unlimited feeds + sensor mesh",
      "Zero-trust access control",
      "24/7 monitored response cell",
      "Automated lockdown playbooks",
      "SOC 2 / ISO evidence export",
    ],
    cta: "Get a quote",
    featured: true,
  },
  {
    name: "Fortress",
    price: "Custom",
    cadence: "",
    tagline: "Multi-site enterprise grid",
    features: [
      "Everything in Sentinel",
      "Dedicated edge appliances",
      "On-prem / air-gapped deploy",
      "Named security architect",
      "Custom SLAs & integrations",
    ],
    cta: "Talk to sales",
    featured: false,
  },
]

export const FAQS = [
  {
    q: "How fast can Sentinel be deployed?",
    a: "Most single-site installs are live within 4 days. Our edge appliances ship pre-configured, and our team handles camera mapping, policy setup and validation remotely.",
  },
  {
    q: "Does it work with my existing cameras?",
    a: "Yes. Sentinel is hardware-agnostic and connects to ONVIF / RTSP feeds from virtually any IP camera, plus most major LiDAR and motion-sensor vendors.",
  },
  {
    q: "What happens if the internet goes down?",
    a: "Detection, recording and lockdown all run on the local edge appliance. Sentinel keeps defending air-gapped and syncs events the moment connectivity returns.",
  },
  {
    q: "Who reviews the alerts?",
    a: "Verified threats escalate to our 24/7 operations cell. You choose how much autonomy to grant — from advisory alerts to fully automated lockdown.",
  },
  {
    q: "Is my footage secure and private?",
    a: "All streams are encrypted in transit and at rest. Access is zero-trust and fully logged, and we generate SOC 2 / ISO 27001 / GDPR evidence continuously.",
  },
]
