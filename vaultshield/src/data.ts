import {
  ShieldCheck,
  Fingerprint,
  KeyRound,
  Zap,
  EyeOff,
  RefreshCw,
  Bell,
  Globe,
  type LucideIcon,
} from "lucide-react"

export const NAV_LINKS = [
  { label: "Vault", href: "#vault" },
  { label: "Plans", href: "#plans" },
  { label: "Install", href: "#install" },
  { label: "News", href: "#news" },
  { label: "Help", href: "#help" },
]

export type Feature = {
  icon: LucideIcon
  title: string
  body: string
  accent: "green" | "cyan" | "violet" | "gold"
}

export const FEATURES: Feature[] = [
  {
    icon: ShieldCheck,
    title: "Zero-knowledge vault",
    body: "Everything is sealed with AES-256 and end-to-end encryption before it leaves your device. Not even we can read it.",
    accent: "green",
  },
  {
    icon: Fingerprint,
    title: "Biometric one-tap",
    body: "Face, fingerprint, or passkey. Unlock in under 200ms with hardware-backed authentication on every device.",
    accent: "cyan",
  },
  {
    icon: KeyRound,
    title: "Passkey-native",
    body: "Generate, store, and autofill passkeys and TOTP codes. Phishing-resistant logins, zero passwords to remember.",
    accent: "violet",
  },
  {
    icon: EyeOff,
    title: "Dark-web watch",
    body: "Continuous breach monitoring across 14B+ leaked records. We ping you the second a credential is exposed.",
    accent: "gold",
  },
  {
    icon: RefreshCw,
    title: "Auto-rotate secrets",
    body: "Weak or reused passwords are flagged and rotated on a schedule — across every site, with one approval.",
    accent: "green",
  },
  {
    icon: Globe,
    title: "Sync everywhere",
    body: "Vault state replicates instantly across macOS, Windows, iOS, Android, and the browser. Offline-first.",
    accent: "cyan",
  },
]

export const STATS = [
  { value: "AES-256", label: "Bit encryption", accent: "green" as const },
  { value: "0", label: "Knowledge servers", accent: "cyan" as const },
  { value: "<200ms", label: "Biometric unlock", accent: "violet" as const },
  { value: "14B+", label: "Breaches watched", accent: "gold" as const },
]

export type Plan = {
  name: string
  price: string
  cadence: string
  tagline: string
  features: string[]
  cta: string
  featured?: boolean
}

export const PLANS: Plan[] = [
  {
    name: "Solo",
    price: "$0",
    cadence: "forever",
    tagline: "Everything one person needs to go passwordless.",
    features: [
      "Unlimited passwords & passkeys",
      "1 device sync",
      "Biometric unlock",
      "Built-in 2FA / TOTP",
    ],
    cta: "Start For Free",
  },
  {
    name: "Pro",
    price: "$3",
    cadence: "per month",
    tagline: "For power users who live across every device.",
    features: [
      "Everything in Solo",
      "Unlimited device sync",
      "Dark-web breach monitoring",
      "Encrypted file & note storage",
      "Auto-rotate weak secrets",
      "Priority recovery support",
    ],
    cta: "Go Pro",
    featured: true,
  },
  {
    name: "Family",
    price: "$5",
    cadence: "per month",
    tagline: "Protect up to 6 people with shared vaults.",
    features: [
      "Everything in Pro",
      "6 member seats",
      "Shared & private vaults",
      "Emergency access delegation",
      "Family security dashboard",
    ],
    cta: "Protect Family",
  },
]

export const FAQS = [
  {
    q: "What does zero-knowledge actually mean?",
    a: "Your master password and vault keys never leave your device unencrypted. We store only opaque ciphertext, so a breach of our servers reveals nothing — even to us.",
  },
  {
    q: "What happens if I forget my master password?",
    a: "Because we can't read your vault, we can't reset it for you. Instead, set up a recovery key or trusted emergency contacts during onboarding so you're never locked out.",
  },
  {
    q: "Does it work offline?",
    a: "Yes. VaultShield is offline-first. Your encrypted vault is cached locally and syncs the moment you reconnect — no waiting, no blank screens.",
  },
  {
    q: "Can I import from my old password manager?",
    a: "One-click importers for 1Password, LastPass, Bitwarden, Chrome, and CSV. Everything is re-encrypted on-device during import.",
  },
  {
    q: "Why a true-black OLED interface?",
    a: "Pure #000000 pixels are physically off on OLED panels — that means lower power draw, less eye strain in the dark, and zero light leak when you unlock your vault in public.",
  },
]

export const TICKER = [
  "AES-256-GCM",
  "Argon2id KDF",
  "Zero-Knowledge",
  "WebAuthn",
  "Passkeys",
  "SOC 2 Type II",
  "TOTP / HOTP",
  "End-to-End",
  "FIDO2",
  "Open Audited",
]

export { Zap, Bell }
