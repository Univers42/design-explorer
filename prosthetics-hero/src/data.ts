// Static dataset powering the Prosthetics Hero telemetry console.
// All values are illustrative product copy/data for the gallery demo.

export const KPIS = [
  {
    label: "Active Limbs",
    value: "12,480",
    delta: "+4.2%",
    up: true,
    sub: "fielded units online",
    spark: [22, 26, 24, 30, 28, 34, 33, 38, 42, 40, 46, 49],
    accent: "blue" as const,
  },
  {
    label: "Avg Gait Score",
    value: "94.6",
    delta: "+1.8",
    up: true,
    sub: "of 100, last 24h",
    spark: [70, 72, 71, 76, 80, 79, 84, 86, 88, 90, 92, 95],
    accent: "green" as const,
  },
  {
    label: "Grip Force",
    value: "38.2 N",
    delta: "-0.6 N",
    up: false,
    sub: "median, all hands",
    spark: [40, 41, 39, 42, 38, 40, 37, 39, 38, 36, 38, 38],
    accent: "amber" as const,
  },
  {
    label: "Battery Health",
    value: "97.1%",
    delta: "+0.3%",
    up: true,
    sub: "fleet state of charge",
    spark: [88, 89, 90, 91, 92, 93, 94, 95, 95, 96, 97, 97],
    accent: "violet" as const,
  },
]

export const BULLETS = [
  { label: "Step symmetry", value: 92, target: 90, max: 100, unit: "%" },
  { label: "Socket pressure", value: 64, target: 75, max: 100, unit: "kPa" },
  { label: "Response latency", value: 18, target: 25, max: 60, unit: "ms" },
  { label: "Energy return", value: 81, target: 80, max: 100, unit: "%" },
]

// gait waveform (two channels) for the streaming line chart
export const GAIT_A = [
  18, 34, 52, 70, 84, 92, 88, 74, 56, 40, 28, 22, 30, 48, 66, 82, 90, 86, 70, 52,
  36, 26, 24, 38, 58, 76, 88, 90, 78, 60,
]
export const GAIT_B = [
  62, 50, 38, 28, 24, 30, 44, 60, 76, 86, 90, 84, 70, 52, 38, 28, 26, 34, 50, 68,
  82, 90, 86, 72, 54, 40, 30, 26, 36, 54,
]

export const FITTINGS = [
  { id: "PH-2049", patient: "A. Okafor", limb: "Below-knee", stage: "Scanning", pct: 18, status: "active" },
  { id: "PH-2051", patient: "M. Larsen", limb: "Trans-radial", stage: "Printing", pct: 54, status: "active" },
  { id: "PH-2052", patient: "R. Chowdhury", limb: "Above-knee", stage: "Calibrating", pct: 81, status: "warn" },
  { id: "PH-2055", patient: "J. Mwangi", limb: "Partial-hand", stage: "Delivered", pct: 100, status: "ok" },
  { id: "PH-2057", patient: "S. Petrova", limb: "Below-knee", stage: "Fitting", pct: 67, status: "active" },
  { id: "PH-2060", patient: "D. Alvarez", limb: "Trans-radial", stage: "Queued", pct: 4, status: "idle" },
]

export const FEATURES = [
  {
    code: "01 · SENSE",
    title: "32-channel myoelectric sensing",
    body: "Surface electrodes sample muscle intent at 2 kHz and resolve grasp patterns in under 20 ms — no learning curve, just move.",
    stat: "2 kHz",
    statLabel: "sample rate",
  },
  {
    code: "02 · ADAPT",
    title: "On-device terrain model",
    body: "An embedded model classifies ramps, stairs and uneven ground, retuning ankle stiffness step-by-step so you stop thinking about the floor.",
    stat: "11 ms",
    statLabel: "inference",
  },
  {
    code: "03 · ENDURE",
    title: "Five-day field battery",
    body: "Regenerative joints harvest energy on heel-strike. A full charge clears a working week; a 10-minute top-up returns a full day.",
    stat: "5 days",
    statLabel: "per charge",
  },
  {
    code: "04 · TRACK",
    title: "Live clinician console",
    body: "Every metric on this dashboard streams to your care team. Adjustments ship over-the-air — most tweaks never need a clinic visit.",
    stat: "OTA",
    statLabel: "updates",
  },
]

export const PLANS = [
  {
    name: "Essential",
    price: "$0",
    cadence: "with eligible coverage",
    desc: "Core smart limb, app, and remote tuning.",
    feats: ["Smart myoelectric limb", "Companion app + telemetry", "Remote OTA tuning", "1-year warranty"],
    featured: false,
  },
  {
    name: "Hero",
    price: "$89",
    cadence: "/ month membership",
    desc: "Everything in Essential, plus proactive care.",
    feats: ["Priority refits & repairs", "Live clinician console", "Spare battery + sleeve kit", "5-year warranty", "24/7 support line"],
    featured: true,
  },
  {
    name: "Clinic",
    price: "Custom",
    cadence: "per fleet, billed annually",
    desc: "Multi-patient deployment for care providers.",
    feats: ["Fleet dashboard & roles", "Bulk fitting pipeline", "API + EHR export", "On-site training", "Dedicated success engineer"],
    featured: false,
  },
]

export const FAQS = [
  {
    q: "How fast is a fitting?",
    a: "A first scan takes about 20 minutes. From scan to a calibrated, walking limb is typically 7–10 days — and you can watch each stage move across the fitting pipeline in real time.",
  },
  {
    q: "Will my insurance cover it?",
    a: "Most plans cover the Essential limb under standard prosthetic benefits. Our team verifies eligibility before you commit and handles the paperwork end to end.",
  },
  {
    q: "What does the live console show?",
    a: "Gait symmetry, grip force, socket pressure, battery health and response latency — the same metrics your clinician sees. Nothing is hidden behind a hover; every value is on screen as text.",
  },
  {
    q: "Is the data private?",
    a: "Telemetry is encrypted in transit and at rest. You control who on your care team can view it, and you can export or delete your data at any time.",
  },
]

export const TICKER = [
  "GAIT 94.6", "GRIP 38.2N", "BATT 97.1%", "LATENCY 18ms", "SYMMETRY 92%",
  "SOCKET 64kPa", "UPTIME 99.98%", "ACTIVE 12,480", "RANGE 5d", "INFER 11ms",
]
