export const NAV = [
  { label: "Problem", href: "#problem" },
  { label: "Product", href: "#product" },
  { label: "Traction", href: "#traction" },
  { label: "Market", href: "#market" },
  { label: "The Round", href: "#round" },
  { label: "FAQ", href: "#faq" },
]

export const METRICS = [
  { value: "$4.2M", label: "ARR", sub: "+218% YoY", color: "red" as const },
  { value: "94%", label: "Net Revenue Retention", sub: "logo churn < 1%", color: "blue" as const },
  { value: "312", label: "Plants Deployed", sub: "across 14 countries", color: "yellow" as const },
  { value: "11mo", label: "CAC Payback", sub: "down from 19mo", color: "ink" as const },
]

export const PROBLEMS = [
  {
    no: "01",
    title: "Machines don't talk",
    body: "The average factory runs 40+ control systems from 12 vendors, none of which share a protocol. Data dies on the floor.",
    color: "red" as const,
  },
  {
    no: "02",
    title: "Downtime is invisible",
    body: "Unplanned stoppages cost industrial firms $50B a year — yet most operators learn about a fault only after the line is dead.",
    color: "blue" as const,
  },
  {
    no: "03",
    title: "Integration takes months",
    body: "Connecting a single new line to legacy MES software is a six-figure, six-month systems-integration project. It shouldn't be.",
    color: "yellow" as const,
  },
]

export const FEATURES = [
  {
    title: "Universal Bus",
    body: "One driver layer speaks to every PLC, robot and sensor — Siemens, Fanuc, Rockwell, Mitsubishi — out of the box.",
    tag: "Connectivity",
    color: "blue" as const,
  },
  {
    title: "Live Twin",
    body: "A real-time digital twin of the whole plant. See throughput, OEE and bottlenecks the instant they happen.",
    tag: "Visibility",
    color: "red" as const,
  },
  {
    title: "Predict Engine",
    body: "On-device models flag a failing bearing weeks before it breaks. 71% of stoppages are now caught in advance.",
    tag: "Intelligence",
    color: "yellow" as const,
  },
  {
    title: "No-Code Flows",
    body: "Drag-and-drop automations let plant engineers ship logic in an afternoon — no integrator, no firmware burn.",
    tag: "Speed",
    color: "ink" as const,
  },
]

export const TRACTION = [
  { quarter: "Q1", arr: 18 },
  { quarter: "Q2", arr: 31 },
  { quarter: "Q3", arr: 47 },
  { quarter: "Q4", arr: 68 },
  { quarter: "Q1", arr: 100 },
]

export const LOGOS = [
  "VOLTA MOTORS", "KRAUS STEEL", "NORDPACK", "HELIX FOODS",
  "ATLAS GLASS", "PRIME AERO", "MERIDIAN", "TOKAI ROBOTICS",
]

export const USE = [
  { label: "Engineering & R&D", pct: 45, color: "red" as const },
  { label: "Go-to-Market", pct: 30, color: "blue" as const },
  { label: "Ops & Deployment", pct: 25, color: "yellow" as const },
]

export const ROUND = [
  { k: "Raising", v: "$18M Series B" },
  { k: "Pre-money", v: "$92M" },
  { k: "Lead", v: "Open — $8M allocation" },
  { k: "Use of funds", v: "Scale GTM + global support" },
  { k: "Runway", v: "30 months post-close" },
  { k: "Close target", v: "Q3 2026" },
]

export const FAQ = [
  {
    q: "What stage is FORMA at?",
    a: "Series B. We crossed $4.2M ARR with 312 plants live, 94% net revenue retention, and a CAC payback of 11 months — the unit economics of a much later-stage company.",
  },
  {
    q: "How defensible is the moat?",
    a: "Our universal driver layer took four years and 40+ protocol integrations to build. Every new plant deepens the data advantage feeding the Predict Engine, which competitors can't replicate without the install base.",
  },
  {
    q: "Who is the team?",
    a: "Founders ex-Siemens MindSphere and ex-Tesla manufacturing. 38 people, 21 in engineering. Two PhDs in industrial controls leading the Predict Engine.",
  },
  {
    q: "What does this round buy?",
    a: "$18M to triple the GTM motion, stand up EMEA and APAC support, and ship the Predict Engine v3. Plan takes us to ~$20M ARR and Series C readiness.",
  },
  {
    q: "Why now?",
    a: "Reshoring, labor shortages and the cost of downtime have made plant intelligence a board-level priority. The market is moving from pilots to fleet-wide rollouts — and we're already on the floor.",
  },
]
