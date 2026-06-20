import {
  ScrollText,
  Headset,
  Database,
  BookOpenText,
  Feather,
  Compass,
} from "lucide-react"

export const navLinks = [
  { label: "Treatise", href: "#treatise" },
  { label: "Faculties", href: "#faculties" },
  { label: "Testaments", href: "#testaments" },
  { label: "Tuition", href: "#tuition" },
  { label: "Correspond", href: "#correspond" },
]

export const faculties = [
  {
    numeral: "I",
    icon: ScrollText,
    title: "Lead Generation",
    body: "The agent reads the field, drafts the overtures, and qualifies every prospect with the patience of a research fellow combing the stacks.",
  },
  {
    numeral: "II",
    icon: Headset,
    title: "Customer Support",
    body: "Replies composed in your house style, citing the record, escalating only what merits a human hand. Tireless office hours, kept perfectly.",
  },
  {
    numeral: "III",
    icon: Database,
    title: "Data Entry",
    body: "Ledgers reconciled, records transcribed, archives kept in immaculate order. No marginalia lost, no figure transposed.",
  },
  {
    numeral: "IV",
    icon: BookOpenText,
    title: "Knowledge Recall",
    body: "Every memo, contract and thread becomes a citable source. Ask in plain prose; receive an answer with its provenance attached.",
  },
  {
    numeral: "V",
    icon: Feather,
    title: "Drafting & Editing",
    body: "Proposals, briefs and summaries written to your standard, then revised against your notes until the prose is worthy of the seal.",
  },
  {
    numeral: "VI",
    icon: Compass,
    title: "Workflow Orchestration",
    body: "It convenes your tools the way a registrar convenes a faculty: each step in order, each handoff recorded, nothing left to chance.",
  },
]

export const testaments = [
  {
    quote:
      "Finlytic reads our correspondence the way a good archivist reads a collection — nothing escapes it, and everything is returned to its proper place.",
    name: "Dr. Helena Marchetti",
    title: "Director of Operations, Brightwell Institute",
  },
  {
    quote:
      "We retired three brittle scripts and a backlog of data entry in a fortnight. It works like a diligent junior fellow who never tires and never forgets a citation.",
    name: "Prof. Adetokunbo Ogun",
    title: "Head of Revenue, Lyceum Capital",
  },
  {
    quote:
      "Support replies now carry our exact voice and cite the record every time. Our patrons believe a scholar answered them — and, in a manner of speaking, one did.",
    name: "Margaret Ashworth",
    title: "Chief of Staff, Pemberton & Vale",
  },
]

export const tuition = [
  {
    name: "Apprentice",
    price: "0",
    cadence: "per month",
    blurb: "A reading desk in the public hall — for the solo scholar.",
    features: [
      "1 active agent",
      "500 tasks / month",
      "Knowledge recall, 2,000 sources",
      "Community correspondence",
    ],
    featured: false,
    cta: "Enrol Free",
  },
  {
    name: "Fellow",
    price: "84",
    cadence: "per month",
    blurb: "A private study with the full archive at hand.",
    features: [
      "5 active agents",
      "Unlimited tasks",
      "Lead gen, support & data entry",
      "Custom house style & tone",
      "Priority correspondence",
    ],
    featured: true,
    cta: "Take the Fellowship",
  },
  {
    name: "Chair",
    price: "Bespoke",
    cadence: "by arrangement",
    blurb: "An endowed chair — your own wing of the library.",
    features: [
      "Unlimited agents & seats",
      "On-premise archive option",
      "Dedicated registrar (SLA)",
      "Bespoke faculty training",
      "Audit & compliance ledger",
    ],
    featured: false,
    cta: "Request an Audience",
  },
]

export const faqs = [
  {
    q: "Is Finlytic an autonomous agent or merely a chatbot?",
    a: "An agent. It plans multi-step work, calls your tools, keeps a record of every action, and returns with finished results — not just a reply in a window.",
  },
  {
    q: "How does it learn our house style?",
    a: "You furnish a handful of exemplar documents and a short style note. The agent drafts against them and refines to your marginalia, much as a junior fellow would under a supervisor.",
  },
  {
    q: "Where is our knowledge kept?",
    a: "In an encrypted private archive. On the Chair plan you may keep the entire collection on your own premises, with the agent reading it in place.",
  },
  {
    q: "Can it cite its sources?",
    a: "Always. Every answer drawn from your records arrives with provenance — the document, the passage, the date — so nothing is taken on faith.",
  },
  {
    q: "What if a task exceeds the agent's confidence?",
    a: "It escalates. A matter beyond its remit is handed to a human with full context and its working notes attached, rather than guessed at.",
  },
]
