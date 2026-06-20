import { useCallback, useEffect, useRef, useState } from "react"
import { Power, RotateCcw, Maximize2, Cpu } from "lucide-react"
import { Terminal as XTerm } from "@xterm/xterm"
import { FitAddon } from "@xterm/addon-fit"
import "@xterm/xterm/css/xterm.css"
import { Button } from "@/components/ui/button"

declare global {
  interface Window {
    V86: any
  }
}

type BootState = "idle" | "booting" | "running" | "error"

const HINTS = ["ls /", "uname -a", "cat /etc/issue", "vi hello.txt", "free -m", "top"]

// xterm theme tuned to the phosphor-CRT palette
const TERM_THEME = {
  background: "#06100a",
  foreground: "#39ff7a",
  cursor: "#39ff7a",
  cursorAccent: "#06100a",
  selectionBackground: "#1f5135",
  black: "#06100a",
  red: "#ff2e88",
  green: "#39ff7a",
  yellow: "#ffb000",
  blue: "#18e0ff",
  magenta: "#ff2e88",
  cyan: "#18e0ff",
  white: "#c8f7d4",
  brightBlack: "#2a4034",
  brightRed: "#ff5fa2",
  brightGreen: "#7dffab",
  brightYellow: "#ffce5c",
  brightBlue: "#62ecff",
  brightMagenta: "#ff5fa2",
  brightCyan: "#62ecff",
  brightWhite: "#e8ffef",
}

export function Terminal() {
  const mountRef = useRef<HTMLDivElement | null>(null)
  const emulatorRef = useRef<any>(null)
  const termRef = useRef<XTerm | null>(null)
  const fitRef = useRef<FitAddon | null>(null)
  const tailRef = useRef<string>("") // rolling serial tail for auto-login detection
  const sentUserRef = useRef(false)
  const sentPassRef = useRef(false)
  const [state, setState] = useState<BootState>("idle")
  const [progress, setProgress] = useState(0)
  const [errMsg, setErrMsg] = useState("")

  const focusTerm = useCallback(() => {
    termRef.current?.focus()
  }, [])

  const boot = useCallback(() => {
    if (emulatorRef.current) {
      focusTerm()
      return
    }
    const V86 = window.V86
    if (!V86) {
      setState("error")
      setErrMsg("v86 failed to load. Refresh the page and try again.")
      return
    }
    if (!mountRef.current) return

    setState("booting")
    setProgress(0)

    // --- spin up the xterm terminal ---
    const term = new XTerm({
      convertEol: false,
      cursorBlink: true,
      fontFamily: '"VT323", "DejaVu Sans Mono", "Courier New", monospace',
      fontSize: 18,
      lineHeight: 1.0,
      theme: TERM_THEME,
      scrollback: 2000,
    })
    const fit = new FitAddon()
    term.loadAddon(fit)
    term.open(mountRef.current)
    try {
      fit.fit()
    } catch {
      /* container not laid out yet — ignore */
    }
    termRef.current = term
    fitRef.current = fit
    term.writeln("\x1b[1;32mrabt\x1b[0m :: waking the rat machine…")
    term.writeln("\x1b[2;37mdownloading kernel + booting an x86 PC in WebAssembly\x1b[0m")
    term.writeln("")

    let emulator: any
    try {
      emulator = new V86({
        wasm_path: "/v86/v86.wasm",
        memory_size: 64 * 1024 * 1024,
        vga_memory_size: 8 * 1024 * 1024,
        bios: { url: "/v86/seabios.bin" },
        vga_bios: { url: "/v86/vgabios.bin" },
        cdrom: { url: "/v86/linux.iso" },
        // No PC speaker: a terminal needs no audio, and a suspended AudioContext
        // (autoplay policy) can stall v86's startup. Disabling it is reliable.
        disable_speaker: true,
        autostart: true,
      })
    } catch (err: any) {
      setState("error")
      setErrMsg(String(err?.message || err))
      term.dispose()
      termRef.current = null
      return
    }
    emulatorRef.current = emulator

    // serial OUT (VM -> screen): write bytes to xterm + watch for the login prompt
    emulator.add_listener("serial0-output-byte", (e: any) => {
      const code = typeof e === "number" ? e : e?.byte
      if (code == null) return
      const ch = String.fromCharCode(code)
      term.write(ch)

      // keep a short rolling tail to detect prompts
      tailRef.current = (tailRef.current + ch).slice(-64)
      const tail = tailRef.current
      if (!sentUserRef.current && /login:\s*$/i.test(tail)) {
        sentUserRef.current = true
        // Buildroot: root has no password — log in automatically.
        setTimeout(() => emulator.serial0_send("root\n"), 250)
      } else if (!sentPassRef.current && /password:\s*$/i.test(tail)) {
        sentPassRef.current = true
        setTimeout(() => emulator.serial0_send("\n"), 250)
      }
    })

    // serial IN (keyboard -> VM)
    term.onData((data: string) => {
      emulatorRef.current?.serial0_send(data)
    })

    emulator.add_listener("download-progress", (e: any) => {
      if (e && e.total) {
        setProgress(Math.min(100, Math.round((e.loaded / e.total) * 100)))
      }
    })

    const goRunning = () => {
      setProgress(100)
      setState((s) => (s === "error" ? s : "running"))
      setTimeout(() => {
        try {
          fitRef.current?.fit()
        } catch {
          /* ignore */
        }
        focusTerm()
      }, 60)
    }
    emulator.add_listener("emulator-loaded", goRunning)
    emulator.add_listener("emulator-ready", goRunning)
    emulator.add_listener("emulator-started", goRunning)
    // safety: reveal the terminal even if an event is missed
    setTimeout(goRunning, 4000)
  }, [focusTerm])

  const reboot = useCallback(() => {
    const emu = emulatorRef.current
    if (!emu) return
    tailRef.current = ""
    sentUserRef.current = false
    sentPassRef.current = false
    termRef.current?.reset()
    try {
      if (typeof emu.restart === "function") {
        emu.restart()
      } else {
        emu.destroy?.()
        emulatorRef.current = null
        termRef.current?.dispose()
        termRef.current = null
        boot()
      }
    } catch {
      emu.destroy?.()
      emulatorRef.current = null
      termRef.current?.dispose()
      termRef.current = null
      boot()
    }
    focusTerm()
  }, [boot, focusTerm])

  // allow the hero / nav "Boot" buttons to start the machine
  useEffect(() => {
    const onBoot = () => {
      mountRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })
      boot()
    }
    window.addEventListener("rabt:boot", onBoot)
    return () => window.removeEventListener("rabt:boot", onBoot)
  }, [boot])

  // keep the terminal fitted to its frame on resize
  useEffect(() => {
    const onResize = () => {
      try {
        fitRef.current?.fit()
      } catch {
        /* ignore */
      }
    }
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [])

  // cleanup
  useEffect(() => {
    return () => {
      emulatorRef.current?.destroy?.()
      emulatorRef.current = null
      termRef.current?.dispose()
      termRef.current = null
    }
  }, [])

  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="pixel-box bg-[#06100a] p-3 sm:p-5 [box-shadow:10px_10px_0_0_rgba(0,0,0,0.7)]">
        {/* top bezel */}
        <div className="mb-3 flex items-center justify-between gap-2 border-b-[3px] border-border pb-3">
          <div className="flex items-center gap-2">
            <span
              className={`inline-block size-3 ${
                state === "running"
                  ? "bg-primary pulse-glow"
                  : state === "booting"
                  ? "bg-amber"
                  : state === "error"
                  ? "bg-destructive"
                  : "bg-muted-foreground"
              }`}
              aria-hidden="true"
            />
            <span className="font-pixel text-[8px] uppercase tracking-widest text-muted-foreground">
              {state === "running"
                ? "rat-os // online"
                : state === "booting"
                ? "booting…"
                : state === "error"
                ? "fault"
                : "powered off"}
            </span>
          </div>
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="size-3 bg-magenta" />
            <span className="size-3 bg-amber" />
            <span className="size-3 bg-cyan" />
          </div>
        </div>

        {/* screen */}
        <div className="crt-scanlines relative aspect-[4/3] w-full overflow-hidden border-[3px] border-primary/40 bg-[#06100a]">
          {/* xterm mounts here; the live serial console renders into it */}
          <div
            ref={mountRef}
            onClick={focusTerm}
            className="absolute inset-0 cursor-text p-2"
            aria-label="Linux terminal"
          />

          {/* idle overlay: BOOT button */}
          {state === "idle" && (
            <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-5 bg-black/75 p-4 text-center">
              <Cpu className="size-10 text-primary float-slow" />
              <p className="font-terminal text-2xl text-foreground">
                a real Linux is asleep in here.
                <br />
                <span className="text-primary text-glow-green">wake it up.</span>
              </p>
              <Button size="xl" onClick={boot} className="pulse-glow">
                <Power className="size-5" />
                Boot the rat OS
              </Button>
              <p className="font-terminal text-base text-muted-foreground">
                ~8&nbsp;MB download · boots & logs you in automatically
              </p>
            </div>
          )}

          {/* booting overlay: progress while assets download (brief) */}
          {state === "booting" && progress < 100 && (
            <div className="absolute inset-x-0 top-0 z-30 flex items-center gap-3 bg-black/70 px-4 py-2">
              <span className="font-pixel text-[8px] uppercase tracking-widest text-amber text-glow-amber">
                loading kernel
              </span>
              <div className="h-3 flex-1 overflow-hidden bg-[#0c1a12]">
                <div
                  className="h-full bg-primary transition-[width] duration-150"
                  style={{
                    width: `${progress}%`,
                    backgroundImage:
                      "repeating-linear-gradient(90deg, transparent 0 6px, rgba(0,0,0,0.35) 6px 8px)",
                  }}
                />
              </div>
              <span className="font-terminal text-base text-muted-foreground">{progress}%</span>
            </div>
          )}

          {/* error overlay */}
          {state === "error" && (
            <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-4 bg-black/85 p-6 text-center">
              <p className="font-pixel text-[10px] uppercase text-destructive">
                kernel panic (the social kind)
              </p>
              <p className="font-terminal text-lg text-muted-foreground">{errMsg}</p>
              <Button
                variant="outline"
                onClick={() => {
                  setState("idle")
                  setErrMsg("")
                }}
              >
                <RotateCcw className="size-4" />
                Try again
              </Button>
            </div>
          )}
        </div>

        {/* bottom bezel: controls + hint strip */}
        <div className="mt-3 flex flex-col gap-3 border-t-[3px] border-border pt-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {state !== "running" && state !== "booting" ? (
                <Button size="sm" onClick={boot}>
                  <Power className="size-3.5" />
                  boot
                </Button>
              ) : (
                <>
                  <Button size="sm" variant="magenta" onClick={reboot} disabled={state === "booting"}>
                    <RotateCcw className="size-3.5" />
                    reboot
                  </Button>
                  <Button size="sm" variant="outline" onClick={focusTerm}>
                    <Maximize2 className="size-3.5" />
                    focus
                  </Button>
                </>
              )}
            </div>
            <span className="font-terminal text-base text-muted-foreground">
              click the screen, then type. you're auto-logged in as{" "}
              <span className="text-primary">root</span>.
            </span>
          </div>

          {/* hint strip */}
          <div className="flex flex-wrap items-center gap-2 overflow-x-auto">
            <span className="font-pixel text-[8px] uppercase text-muted-foreground">try:</span>
            {HINTS.map((h) => (
              <code
                key={h}
                className="pixel-box border-cyan/50 bg-[#06100a] px-2 py-1 font-terminal text-lg text-cyan"
              >
                {h}
              </code>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
