import { useEffect, useState } from "react"
import { motion } from "motion/react"
import {
  Terminal as TerminalIcon,
  Cpu,
  HardDrive,
  Globe,
  Lock,
  Zap,
  Menu,
  X,
  ChevronRight,
  Info,
  Code2,
  Heart,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Terminal } from "@/components/Terminal"
import { PixelRat, PixelRatPortrait, RatRunner } from "@/components/PixelRat"

const NAV = [
  { label: "Terminal", href: "#terminal" },
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how" },
  { label: "Lore", href: "#lore" },
  { label: "FAQ", href: "#faq" },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
}

/* ---------------- NAV ---------------- */
function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const go = (href: string) => {
    setOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b-[3px] border-border transition-colors ${
        scrolled ? "bg-[#0a0e0a]/95 backdrop-blur" : "bg-[#0a0e0a]/70 backdrop-blur"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        {/* logo */}
        <button
          onClick={() => go("#top")}
          className="group flex cursor-pointer items-center gap-2"
          aria-label="rabt home"
        >
          <span className="rat-idle">
            <PixelRat variant="green" size={40} title="rabt mascot rat" />
          </span>
          <span className="font-pixel text-lg text-primary text-glow-green group-hover:text-glow-magenta group-hover:text-magenta transition-colors">
            rabt
          </span>
        </button>

        {/* desktop nav */}
        <nav className="hidden items-center gap-6 md:flex">
          {NAV.map((n) => (
            <button
              key={n.href}
              onClick={() => go(n.href)}
              className="cursor-pointer font-pixel text-[9px] uppercase tracking-wider text-muted-foreground transition-colors hover:text-cyan hover:text-glow-cyan"
            >
              {n.label}
            </button>
          ))}
          <Button
            size="sm"
            onClick={() => window.dispatchEvent(new Event("rabt:boot"))}
          >
            <TerminalIcon className="size-3.5" />
            Boot Linux
          </Button>
        </nav>

        {/* mobile toggle */}
        <button
          className="cursor-pointer p-1 text-primary md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="size-7" /> : <Menu className="size-7" />}
        </button>
      </div>

      {/* mobile drawer */}
      {open && (
        <nav className="border-t-[3px] border-border bg-[#0a0e0a] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {NAV.map((n) => (
              <button
                key={n.href}
                onClick={() => go(n.href)}
                className="flex cursor-pointer items-center justify-between border-b-2 border-border/60 py-2 font-pixel text-[10px] uppercase tracking-wider text-foreground hover:text-cyan"
              >
                {n.label}
                <ChevronRight className="size-4 text-magenta" />
              </button>
            ))}
            <Button
              className="mt-2 w-full"
              onClick={() => {
                setOpen(false)
                window.dispatchEvent(new Event("rabt:boot"))
              }}
            >
              <TerminalIcon className="size-4" />
              Boot Linux
            </Button>
          </div>
        </nav>
      )}
    </header>
  )
}

/* ---------------- HERO ---------------- */
function Hero() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })

  return (
    <section
      id="top"
      className="crt-scanlines relative overflow-hidden px-4 pb-20 pt-16 sm:pt-24"
    >
      {/* scurrying rats across the hero */}
      <RatRunner variant="green" size={44} top="14%" duration={11} delay={0} />
      <RatRunner variant="magenta" size={36} top="32%" duration={8} delay={2.5} direction="left" />
      <RatRunner variant="amber" size={52} top="68%" duration={13} delay={1} />
      <RatRunner variant="cyan" size={30} top="84%" duration={9.5} delay={4} direction="left" />
      <RatRunner variant="gray" size={40} top="50%" duration={15} delay={6} />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          transition={{ duration: 0.5 }}
          className="mb-6 inline-flex items-center gap-2 pixel-box border-magenta/60 bg-card px-3 py-2"
        >
          <span className="size-2.5 bg-primary pulse-glow" />
          <span className="font-pixel text-[8px] uppercase tracking-widest text-muted-foreground">
            real linux · zero backend · run by rats
          </span>
        </motion.div>

        {/* glitch wordmark */}
        <motion.h1
          initial="hidden"
          animate="show"
          variants={fadeUp}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="relative mx-auto font-pixel text-5xl leading-none text-primary text-glow-green sm:text-7xl md:text-8xl"
        >
          <span className="relative inline-block">
            rabt
            <span
              aria-hidden="true"
              className="glitch-layer absolute inset-0 text-magenta opacity-70"
            >
              rabt
            </span>
            <span
              aria-hidden="true"
              className="glitch-layer absolute inset-0 text-cyan opacity-50"
              style={{ animationDelay: "0.4s" }}
            >
              rabt
            </span>
          </span>
        </motion.h1>

        <motion.p
          initial="hidden"
          animate="show"
          variants={fadeUp}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mx-auto mt-6 max-w-2xl font-terminal text-2xl text-foreground sm:text-3xl"
        >
          A <span className="text-amber text-glow-amber">real Linux distro</span> that boots
          entirely in your browser. No installs, no servers — just a tiny x86 machine
          emulated in WebAssembly, snicked together by{" "}
          <span className="text-magenta text-glow-magenta">rats</span>.
        </motion.p>

        <motion.div
          initial="hidden"
          animate="show"
          variants={fadeUp}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button
            size="xl"
            onClick={() => window.dispatchEvent(new Event("rabt:boot"))}
          >
            <TerminalIcon className="size-5" />
            Boot the rat OS
          </Button>
          <Button size="xl" variant="outline" onClick={() => go("#how")}>
            How it works
            <ChevronRight className="size-5" />
          </Button>
        </motion.div>

        {/* fake prompt line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mx-auto mt-12 max-w-md pixel-box bg-[#06100a] px-4 py-3 text-left"
        >
          <code className="font-terminal text-xl text-primary text-glow-green">
            rat@rabt:~$ ./boot_linux.sh<span className="blink">█</span>
          </code>
        </motion.div>
      </div>
    </section>
  )
}

/* ---------------- MARQUEE ---------------- */
function Marquee() {
  const items = [
    "REAL KERNEL",
    "REAL FILESYSTEM",
    "100% IN-BROWSER",
    "ZERO BACKEND",
    "PRIVATE MACHINE",
    "WEBASSEMBLY x86",
    "BUSYBOX USERLAND",
    "RUN BY RATS",
  ]
  const doubled = [...items, ...items]
  return (
    <div className="overflow-hidden border-y-[3px] border-border bg-magenta py-2">
      <div className="marquee-track flex w-max gap-8">
        {doubled.map((t, i) => (
          <span
            key={i}
            className="flex items-center gap-3 font-pixel text-[9px] uppercase tracking-widest text-white"
          >
            <PixelRat variant="gray" size={18} title="" />
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

/* ---------------- TERMINAL SECTION ---------------- */
function TerminalSection() {
  return (
    <section id="terminal" className="relative px-4 py-20">
      <SectionHeading
        kicker="// the centerpiece"
        title="Boot a real Linux"
        sub="This isn't a fake animation. It's an actual x86 PC running in WebAssembly, booting a real Linux kernel with a BusyBox userland. Hit boot, click the screen, and type."
      />
      <div className="mt-10">
        <Terminal />
      </div>
    </section>
  )
}

/* ---------------- FEATURES ---------------- */
const FEATURES = [
  {
    icon: Cpu,
    title: "Real kernel",
    body: "A genuine Linux kernel boots inside the emulated machine. uname -a doesn't lie.",
    accent: "text-primary text-glow-green",
    box: "[box-shadow:6px_6px_0_0_var(--color-primary)]",
  },
  {
    icon: HardDrive,
    title: "Real filesystem",
    body: "An in-RAM root with BusyBox coreutils. Make files, edit them in vi, cat them back.",
    accent: "text-amber text-glow-amber",
    box: "[box-shadow:6px_6px_0_0_var(--color-amber)]",
  },
  {
    icon: Globe,
    title: "100% in your browser",
    body: "No server runs the OS. The whole x86 machine is emulated client-side in WASM.",
    accent: "text-cyan text-glow-cyan",
    box: "[box-shadow:6px_6px_0_0_var(--color-cyan)]",
  },
  {
    icon: Lock,
    title: "Your own private machine",
    body: "Every visitor gets an isolated VM. Nothing is shared, nothing phones home.",
    accent: "text-magenta text-glow-magenta",
    box: "[box-shadow:6px_6px_0_0_var(--color-magenta)]",
  },
]

function Features() {
  return (
    <section id="features" className="px-4 py-20">
      <SectionHeading
        kicker="// why rats trust it"
        title="Small machine, real deal"
        sub="Four reasons rabt isn't smoke and mirrors."
      />
      <div className="mx-auto mt-12 grid max-w-5xl gap-6 sm:grid-cols-2">
        {FEATURES.map((f, i) => (
          <motion.div
            key={f.title}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeUp}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className={`pixel-box bg-card p-6 ${f.box} transition-transform hover:-translate-y-1`}
          >
            <div className="mb-4 inline-flex pixel-box border-current bg-[#06100a] p-3">
              <f.icon className={`size-7 ${f.accent}`} />
            </div>
            <h3 className={`font-pixel text-xs uppercase ${f.accent}`}>{f.title}</h3>
            <p className="mt-3 font-terminal text-xl text-muted-foreground">{f.body}</p>
          </motion.div>
        ))}
      </div>

      {/* stat strip */}
      <div className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          ["~8 MB", "to boot"],
          ["64 MB", "of RAM"],
          ["0", "servers"],
          ["∞", "rats"],
        ].map(([n, l]) => (
          <div key={l} className="pixel-box bg-card p-4 text-center">
            <div className="font-pixel text-lg text-primary text-glow-green">{n}</div>
            <div className="mt-2 font-terminal text-base uppercase text-muted-foreground">
              {l}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ---------------- HOW IT WORKS ---------------- */
const STEPS = [
  {
    n: "01",
    title: "Your browser downloads ~8 MB",
    body: "libv86.js, a WASM module, two BIOS blobs, and a tiny linux.iso. That's the whole computer.",
  },
  {
    n: "02",
    title: "v86 emulates a full x86 PC",
    body: "The WebAssembly core pretends to be a 32-bit Intel machine — CPU, memory, devices, the lot.",
  },
  {
    n: "03",
    title: "SeaBIOS boots the ISO",
    body: "Just like a real PC, the BIOS hands off to the bootloader on the CD-ROM image.",
  },
  {
    n: "04",
    title: "Linux + BusyBox come alive",
    body: "A real kernel boots to a real shell. You type; the rats route your keystrokes to the VM.",
  },
]

function HowItWorks() {
  return (
    <section id="how" className="px-4 py-20">
      <SectionHeading
        kicker="// the magic, explained"
        title="How a rat boots Linux"
        sub="No backend is doing the work. Everything happens on the little machine in your tab."
      />

      <div className="mx-auto mt-12 grid max-w-5xl items-start gap-8 md:grid-cols-[1fr_auto]">
        <div className="flex flex-col gap-4">
          {STEPS.map((s, i) => (
            <motion.div
              key={s.n}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              variants={fadeUp}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="flex gap-4 pixel-box bg-card p-5"
            >
              <span className="font-pixel text-lg text-magenta text-glow-magenta">
                {s.n}
              </span>
              <div>
                <h3 className="font-pixel text-[11px] uppercase text-foreground">
                  {s.title}
                </h3>
                <p className="mt-2 font-terminal text-xl text-muted-foreground">
                  {s.body}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* pixel diagram + mascot */}
        <div className="mx-auto flex flex-col items-center gap-4 pixel-box bg-[#06100a] p-6 md:sticky md:top-24">
          <span className="float-slow">
            <PixelRatPortrait variant="green" size={130} title="engineer rat" />
          </span>
          <div className="flex flex-col items-center gap-2 font-pixel text-[8px] uppercase text-muted-foreground">
            {["browser", "↓", "v86 wasm", "↓", "x86 cpu", "↓", "linux.iso", "↓", "shell :)"].map(
              (t, i) => (
                <span
                  key={i}
                  className={
                    t === "↓"
                      ? "text-magenta"
                      : i === 8
                      ? "text-primary text-glow-green"
                      : "text-cyan"
                  }
                >
                  {t}
                </span>
              )
            )}
          </div>
          <Zap className="size-5 text-amber" />
        </div>
      </div>
    </section>
  )
}

/* ---------------- LORE / RAT GALLERY ---------------- */
const RATS = [
  {
    v: "green" as const,
    name: "Phosphor",
    role: "kernel wrangler",
    line: "boots the OS before you finish reading this.",
  },
  {
    v: "magenta" as const,
    name: "Snick",
    role: "keystroke courier",
    line: "carries your keypresses down into the VM. tireless.",
  },
  {
    v: "amber" as const,
    name: "Filesys",
    role: "in-RAM librarian",
    line: "keeps your files in memory. forgets everything on refresh.",
  },
  {
    v: "cyan" as const,
    name: "Wasm",
    role: "emulation gremlin",
    line: "pretends to be an entire x86 PC. very convincing.",
  },
  {
    v: "gray" as const,
    name: "Sewer Steve",
    role: "the chill one",
    line: "just vibes in the footer.",
  },
]

function Lore() {
  return (
    <section id="lore" className="px-4 py-20">
      <SectionHeading
        kicker="// meet the colony"
        title="The rats run the place"
        sub="rabt isn't a company. It's a sewer of pixel rats keeping a tiny Linux alive in your tab."
      />

      <div className="mx-auto mt-12 grid max-w-5xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {RATS.map((r, i) => (
          <motion.div
            key={r.name}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            variants={fadeUp}
            transition={{ duration: 0.5, delay: i * 0.07 }}
            className="group flex flex-col items-center gap-3 pixel-box bg-card p-6 text-center transition-transform hover:-translate-y-1 hover:[box-shadow:6px_6px_0_0_var(--color-magenta)]"
          >
            <span className="rat-idle">
              <PixelRatPortrait variant={r.v} size={110} title={`${r.name} the rat`} />
            </span>
            <h3 className="font-pixel text-xs uppercase text-primary text-glow-green">
              {r.name}
            </h3>
            <span className="font-pixel text-[8px] uppercase text-magenta">{r.role}</span>
            <p className="font-terminal text-lg text-muted-foreground">{r.line}</p>
          </motion.div>
        ))}

        {/* about modal card */}
        <div className="flex flex-col items-center justify-center gap-4 pixel-box border-cyan bg-[#06100a] p-6 text-center">
          <Info className="size-9 text-cyan text-glow-cyan" />
          <p className="font-terminal text-xl text-muted-foreground">
            Wait — what even is this thing?
          </p>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="amber" size="sm">
                What is rabt?
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>what is rabt?</DialogTitle>
                <DialogDescription>
                  the honest, no-marketing version.
                </DialogDescription>
              </DialogHeader>
              <div className="flex flex-col gap-3 font-terminal text-xl text-foreground">
                <p>
                  rabt boots a <span className="text-primary">real Linux kernel</span> with a
                  BusyBox userland inside your browser. The whole computer — CPU, RAM,
                  devices — is an x86 PC emulated in WebAssembly by the{" "}
                  <span className="text-cyan">v86</span> project.
                </p>
                <p>
                  Because the machine runs entirely client-side, there's{" "}
                  <span className="text-magenta">no backend</span>. Every visitor gets their
                  own private, isolated VM, and it scales globally for free.
                </p>
                <p className="text-muted-foreground">
                  The rats are decorative. The Linux is not.
                </p>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </section>
  )
}

/* ---------------- FAQ ---------------- */
const FAQ = [
  {
    q: "Is this actually Linux, or a simulation?",
    a: "It's a real Linux kernel running on a real (emulated) x86 CPU. Run `uname -a` and `cat /etc/issue` to see for yourself. The only 'fake' part is that the PC is software, not silicon.",
  },
  {
    q: "Where does the OS run? Is there a server?",
    a: "No server runs the OS. The entire machine is emulated in your browser via WebAssembly (the v86 project). Once the ~8 MB of assets download, everything is 100% client-side.",
  },
  {
    q: "Do my files survive a refresh?",
    a: "No. The root filesystem lives in the emulated machine's RAM. Refresh or reboot and you get a clean machine — which is also why it's perfectly safe to experiment.",
  },
  {
    q: "Is it safe? Can it touch my computer?",
    a: "It's sandboxed twice over: the guest Linux only sees the emulated hardware, and that emulator runs inside the browser's own sandbox. It cannot reach your real files.",
  },
  {
    q: "Why is it slow to boot / type?",
    a: "You're emulating an entire x86 CPU in JavaScript+WASM. It's astonishing that it works at all. Give it a moment after boot, then click the screen so keystrokes reach the VM.",
  },
  {
    q: "Why rats?",
    a: "Rats are resourceful, they live in the infrastructure nobody looks at, and they make a tiny Linux feel more alive. Also they're cute as pixels.",
  },
]

function Faq() {
  return (
    <section id="faq" className="px-4 py-20">
      <SectionHeading
        kicker="// questions from the surface"
        title="FAQ"
        sub="Everything the curious (and the suspicious) want to know."
      />
      <div className="mx-auto mt-12 max-w-3xl">
        <Accordion type="single" collapsible defaultValue="item-0">
          {FAQ.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger>{f.q}</AccordionTrigger>
              <AccordionContent>{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}

/* ---------------- FOOTER ---------------- */
function Footer() {
  const go = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  return (
    <footer className="relative mt-10 border-t-[3px] border-border bg-[#06100a]">
      {/* running rats along the top of the footer */}
      <div className="relative h-16 overflow-hidden border-b-[3px] border-border">
        <RatRunner variant="green" size={32} top="30%" duration={10} delay={0} />
        <RatRunner variant="magenta" size={26} top="46%" duration={7.5} delay={1.5} />
        <RatRunner variant="amber" size={36} top="20%" duration={12} delay={3} />
        <RatRunner variant="cyan" size={24} top="55%" duration={9} delay={5} direction="left" />
      </div>

      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row">
          <div className="max-w-sm">
            <div className="flex items-center gap-2">
              <PixelRat variant="green" size={36} title="rabt" />
              <span className="font-pixel text-base text-primary text-glow-green">rabt</span>
            </div>
            <p className="mt-4 font-terminal text-xl text-muted-foreground">
              A real Linux that boots in your browser, run by rats. Powered by the v86
              WebAssembly x86 emulator. No backend, no nonsense.
            </p>
          </div>

          <nav className="grid grid-cols-2 gap-x-10 gap-y-2">
            {NAV.map((n) => (
              <button
                key={n.href}
                onClick={() => go(n.href)}
                className="cursor-pointer text-left font-terminal text-xl text-muted-foreground transition-colors hover:text-cyan"
              >
                {n.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t-2 border-border pt-6 sm:flex-row">
          <p className="font-pixel text-[8px] uppercase text-muted-foreground">
            © {new Date().getFullYear()} rabt colony · no rats were harmed
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/copy/v86"
              target="_blank"
              rel="noreferrer noopener"
              className="flex items-center gap-1.5 font-terminal text-lg text-muted-foreground transition-colors hover:text-primary"
            >
              <Code2 className="size-4" />
              built on v86
            </a>
            <span className="flex items-center gap-1.5 font-terminal text-lg text-muted-foreground">
              made with <Heart className="size-4 text-magenta" /> & cheese
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ---------------- shared heading ---------------- */
function SectionHeading({
  kicker,
  title,
  sub,
}: {
  kicker: string
  title: string
  sub: string
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      variants={fadeUp}
      transition={{ duration: 0.5 }}
      className="mx-auto max-w-2xl text-center"
    >
      <span className="font-pixel text-[8px] uppercase tracking-widest text-magenta text-glow-magenta">
        {kicker}
      </span>
      <h2 className="mt-4 font-pixel text-2xl uppercase leading-tight text-primary text-glow-green sm:text-3xl">
        {title}
      </h2>
      <p className="mt-5 font-terminal text-2xl text-muted-foreground">{sub}</p>
    </motion.div>
  )
}

/* ---------------- APP ---------------- */
export default function App() {
  return (
    <div className="crt-veil min-h-screen">
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <TerminalSection />
        <Features />
        <HowItWorks />
        <Lore />
        <Faq />
      </main>
      <Footer />
    </div>
  )
}
