/* Content for the PULSE conference dashboard. */

export const navLinks = [
  { label: "Overview", href: "#overview" },
  { label: "Rooms", href: "#rooms" },
  { label: "Insights", href: "#insights" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
]

export const stats = [
  { value: "12.4k", label: "Live attendees", color: "bg-neon", delta: "+18%" },
  { value: "37", label: "Active rooms", color: "bg-cyan", delta: "+6" },
  { value: "94%", label: "Engagement", color: "bg-sun", delta: "+12%" },
  { value: "2.1k", label: "Messages / min", color: "bg-pink text-white", delta: "live" },
]

export const rooms = [
  {
    name: "Keynote Stage",
    topic: "The Future of Block UI",
    people: 4820,
    status: "LIVE",
    color: "bg-pink text-white",
    tag: "Main",
  },
  {
    name: "Growth Lab",
    topic: "Subscription Experiments",
    people: 612,
    status: "LIVE",
    color: "bg-neon text-ink",
    tag: "Track A",
  },
  {
    name: "Design Systems",
    topic: "Tokens, Shadows & Grids",
    people: 388,
    status: "STARTING",
    color: "bg-cyan text-ink",
    tag: "Track B",
  },
  {
    name: "AI Workshop",
    topic: "Hands-on Agents",
    people: 254,
    status: "LIVE",
    color: "bg-sun text-ink",
    tag: "Lab",
  },
  {
    name: "Hallway Track",
    topic: "Open networking",
    people: 1140,
    status: "OPEN",
    color: "bg-purple text-white",
    tag: "Social",
  },
  {
    name: "Sponsor Hall",
    topic: "Booths & demos",
    people: 720,
    status: "OPEN",
    color: "bg-blue text-white",
    tag: "Expo",
  },
]

/* Weekly Insights bars — first 24 active (neon), next 36 muted (ink/15) */
export const barsActive = [
  35, 45, 30, 55, 40, 65, 50, 75, 60, 85, 70, 80, 65, 55, 45, 70, 60, 75, 55,
  65, 50, 75, 60, 55,
]
export const barsMuted = [
  45, 70, 60, 75, 55, 65, 50, 75, 60, 85, 70, 55, 45, 70, 60, 75, 55, 65, 50,
  75, 60, 55, 45, 70, 60, 75, 55, 65, 50, 75, 60, 55, 45, 70, 60, 75,
]

export const experiments = [
  { name: "Sprint Retrospective", team: 9, color: "bg-neon", icon: "Zap" },
  { name: "Onboarding Flow v3", team: 5, color: "bg-cyan", icon: "Rocket" },
  { name: "Pricing Page A/B", team: 7, color: "bg-sun", icon: "FlaskConical" },
]

export const activity = [
  { who: "Maya Chen", what: "joined Keynote Stage", time: "now", color: "bg-pink" },
  { who: "Devon Park", what: "started Growth Lab", time: "2m", color: "bg-neon" },
  { who: "Aria Singh", what: "shipped Onboarding v3", time: "8m", color: "bg-cyan" },
  { who: "Leo Marsh", what: "posted in Hallway Track", time: "11m", color: "bg-sun" },
  { who: "Nora Vale", what: "booked Design Systems", time: "17m", color: "bg-purple" },
]

export const pricing = [
  {
    name: "Solo",
    price: "$0",
    cadence: "forever",
    color: "bg-cyan",
    text: "text-ink",
    popular: false,
    features: ["1 live room", "Up to 50 attendees", "Basic insights", "Community support"],
    cta: "Start free",
  },
  {
    name: "Crew",
    price: "$48",
    cadence: "per month",
    color: "bg-neon",
    text: "text-ink",
    popular: true,
    features: [
      "Unlimited rooms",
      "Up to 5,000 attendees",
      "Live block analytics",
      "Growth experiments",
      "Priority support",
    ],
    cta: "Go Crew",
  },
  {
    name: "Festival",
    price: "$240",
    cadence: "per month",
    color: "bg-purple",
    text: "text-white",
    popular: false,
    features: [
      "Everything in Crew",
      "Unlimited attendees",
      "Custom branding blocks",
      "SSO + audit logs",
      "Dedicated success lead",
    ],
    cta: "Talk to us",
  },
]

export const faqs = [
  {
    q: "What makes PULSE different?",
    a: "PULSE turns conference operations into bold, scannable colour blocks. Every metric, room and experiment lives in its own high-contrast tile so your team reads the whole event at a glance — no buried menus, no muddy dashboards.",
  },
  {
    q: "Can I run multiple rooms at once?",
    a: "Yes. On Crew and Festival you can spin up unlimited concurrent rooms, each with its own live attendee count, status block and activity feed. The grid re-flows automatically as rooms open and close.",
  },
  {
    q: "Do the insights update in real time?",
    a: "The Weekly Insights and engagement blocks stream live during an event. Active intervals render in neon, historical context stays muted, so the current moment always pops.",
  },
  {
    q: "Is there a free plan?",
    a: "The Solo plan is free forever and includes one live room for up to 50 attendees plus basic insights — perfect for meetups and internal demos.",
  },
  {
    q: "How does billing work?",
    a: "Monthly, no contracts. Upgrade, downgrade or cancel any time from your dashboard. Festival customers can switch to annual invoicing on request.",
  },
]
