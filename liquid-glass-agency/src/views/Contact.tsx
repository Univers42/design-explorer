import { Mail, MapPin, Clock } from "lucide-react"
import { Reveal } from "@/components/Reveal"
import { ContactForm } from "@/components/ContactForm"

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-[#070a14] py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="lx-aurora lx-aurora-1 absolute opacity-30" />
        <div className="lx-aurora lx-aurora-2 absolute opacity-25" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div>
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.25em] text-white/45">
                Start a project
              </p>
              <h2 className="max-w-xl font-heading text-4xl text-white text-balance sm:text-6xl">
                Let's make something worth remembering.
              </h2>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-white/70 text-pretty">
                Tell us where you want to go. We'll come back within a day with
                a point of view and a path to get there.
              </p>

              <ul className="mt-10 space-y-5">
                <li className="flex items-center gap-4 text-white/80">
                  <span className="grid size-11 place-items-center rounded-2xl bg-white/10">
                    <Mail className="size-5" />
                  </span>
                  <a
                    href="mailto:studio@luma.agency"
                    className="cursor-pointer transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                  >
                    studio@luma.agency
                  </a>
                </li>
                <li className="flex items-center gap-4 text-white/80">
                  <span className="grid size-11 place-items-center rounded-2xl bg-white/10">
                    <MapPin className="size-5" />
                  </span>
                  Remote-first · Paris · New York
                </li>
                <li className="flex items-center gap-4 text-white/80">
                  <span className="grid size-11 place-items-center rounded-2xl bg-white/10">
                    <Clock className="size-5" />
                  </span>
                  Replies within one business day
                </li>
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="liquid-glass rounded-3xl p-6 sm:p-8">
              <ContactForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
