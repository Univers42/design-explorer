/* Content for the duolingo-styleguide site (language-learning style guide),
   rendered in the Memphis idiom. */

export const NAV_LINKS = [
  { label: "Colors", href: "#colors" },
  { label: "Type", href: "#type" },
  { label: "Buttons", href: "#buttons" },
  { label: "Cards", href: "#cards" },
  { label: "Components", href: "#components" },
] as const

/* Swatch palette — fuses Duolingo system colors with the Memphis brights. */
export const SWATCHES = [
  { name: "Duo Green", hex: "#58CC02", text: "#ffffff" },
  { name: "Green Hover", hex: "#46A302", text: "#ffffff" },
  { name: "Memphis Pink", hex: "#FF2D95", text: "#ffffff" },
  { name: "Sunny Yellow", hex: "#FFCE5C", text: "#14110b" },
  { name: "Teal Pop", hex: "#2EC4B6", text: "#14110b" },
  { name: "Grape Purple", hex: "#6A5ACD", text: "#ffffff" },
  { name: "Sky Blue", hex: "#1CB0F6", text: "#ffffff" },
  { name: "Lava Orange", hex: "#FF7A1A", text: "#ffffff" },
  { name: "Streak Red", hex: "#FF4B4B", text: "#ffffff" },
  { name: "Owl Golden", hex: "#FFC800", text: "#14110b" },
  { name: "Cream Paper", hex: "#FDF6E9", text: "#14110b" },
  { name: "Ink Black", hex: "#14110B", text: "#ffffff" },
]

export const TYPE_SCALE = [
  {
    size: "52px",
    meta: "Display / Black 900",
    sample: "hola, hello, bonjour",
    cls: "text-[clamp(2.2rem,6vw,3.25rem)] font-black lowercase text-duogreen leading-none",
  },
  {
    size: "32px",
    meta: "Heading One / 800",
    sample: "Build A Daily Streak",
    cls: "text-3xl font-extrabold text-ink",
  },
  {
    size: "28px",
    meta: "Heading Two / 800",
    sample: "practice makes fluent",
    cls: "text-2xl font-extrabold lowercase text-mhotpink",
  },
  {
    size: "18px",
    meta: "Body / Medium 500",
    sample:
      "Bite-sized lessons keep learners coming back. Comfortable line-height makes long copy effortless to read.",
    cls: "text-lg font-medium text-muted-foreground leading-relaxed",
  },
  {
    size: "14px",
    meta: "Caption / Bold 700",
    sample: "XP EARNED TODAY",
    cls: "text-sm font-bold uppercase tracking-widest text-mpurple",
  },
]

export const FEATURE_CARDS = [
  {
    emoji: "🦉",
    title: "Daily Streaks",
    body: "Reward consistency with loud, celebratory streak counters that learners chase every single day.",
    color: "var(--duo-green)",
    rot: "tilt-l",
  },
  {
    emoji: "🔥",
    title: "Bite-Size Lessons",
    body: "Five-minute units with instant feedback. Quick wins keep motivation sky-high.",
    color: "var(--memphis-orange)",
    rot: "tilt-r",
  },
  {
    emoji: "🏆",
    title: "Leagues & XP",
    body: "Friendly competition with weekly leaderboards. Climb the tiers, flex the badges.",
    color: "var(--memphis-purple)",
    rot: "tilt-l",
  },
  {
    emoji: "🌍",
    title: "40+ Languages",
    body: "From Spanish to Swahili, one playful system scales across every course in the catalog.",
    color: "var(--memphis-teal)",
    rot: "tilt-r",
  },
]

export const COMPONENT_SPECS = [
  {
    q: "What spacing scale powers the grid?",
    a: "An 8px base unit. Tokens step 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 — every panel, gap and offset shadow snaps to it.",
  },
  {
    q: "How are the offset shadows defined?",
    a: "Hard, un-blurred shadows: box-shadow: 8px 8px 0 0 #14110b. Cards lift to 11px on hover and slam to 0 on :active — the Memphis 'press'.",
  },
  {
    q: "Which radius do components use?",
    a: "Zero. Memphis Design is built on crisp corners, 3px ink outlines and clashing fills — no rounding anywhere except the playful Nunito letterforms.",
  },
  {
    q: "What is the motion language?",
    a: "Springy, slightly silly: wobble, bob and slow-spin on decorative shapes; snappy 80ms translate on interactive press. All disabled under prefers-reduced-motion.",
  },
  {
    q: "How is contrast kept accessible?",
    a: "Body and labels sit on cream or white with ink text. Bright fills only carry short caps with white or ink chosen per-swatch to hold AA.",
  },
]

export const STATS = [
  { value: "40+", label: "Languages" },
  { value: "8px", label: "Base Grid" },
  { value: "0px", label: "Border Radius" },
  { value: "100%", label: "Loud" },
]
