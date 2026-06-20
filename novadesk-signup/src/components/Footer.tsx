import { NovaLogo } from "./Logo"
import { Button } from "./ui/button"

const COLUMNS = [
  {
    title: "Product",
    links: ["Overview", "Spaces", "Pricing", "Changelog"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Blog", "Press"],
  },
  {
    title: "Resources",
    links: ["Docs", "Community", "Status", "Contact"],
  },
]

export function Footer() {
  const scrollToSignup = () =>
    document.querySelector("#signup")?.scrollIntoView({ behavior: "smooth" })

  return (
    <footer className="relative px-4 pb-10 pt-10">
      <div className="mx-auto max-w-6xl">
        {/* Final spatial CTA panel */}
        <div className="spatial-window relative overflow-hidden rounded-[2rem] px-6 py-12 text-center sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(100%_120%_at_50%_0%,rgba(167,139,250,0.22),transparent_60%)]" />
          <div className="relative z-10 mx-auto max-w-xl">
            <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              Your desk is waiting <span className="text-spatial">in space</span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
              Set up your profile and jump in right now. Free for 30 days, no card.
            </p>
            <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button variant="accent" size="lg" onClick={scrollToSignup}>
                Launch your account
              </Button>
              <Button variant="glass" size="lg" onClick={scrollToSignup}>
                Sign in
              </Button>
            </div>
          </div>
        </div>

        {/* Footer grid */}
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: "smooth" })
              }}
              className="flex cursor-pointer items-center gap-2.5"
            >
              <NovaLogo size={26} />
              <span className="text-[15px] font-semibold tracking-tight">
                NovaDesk
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              The spatial workspace where your apps, docs and people float exactly
              where you need them.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold tracking-tight">
                {col.title}
              </h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      onClick={(e) => e.preventDefault()}
                      className="cursor-pointer text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} NovaDesk. Built in spatial glass.
          </p>
          <div className="flex gap-5">
            {["Privacy", "Terms", "Security"].map((l) => (
              <a
                key={l}
                href="#"
                onClick={(e) => e.preventDefault()}
                className="cursor-pointer text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
