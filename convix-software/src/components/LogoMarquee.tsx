import { logos } from "@/data"

/* Social proof / logos (Feature-Rich Showcase section 4). */
export function LogoMarquee() {
  const row = [...logos, ...logos]
  return (
    <section className="bg-[#ededed] py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4">
        <p className="text-center text-[13px] font-medium uppercase tracking-[0.18em] text-neutral-500">
          Trusted by modern PR agencies
        </p>
        <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="flex w-max animate-[marquee_34s_linear_infinite] items-center gap-12">
            {row.map((name, i) => (
              <span
                key={i}
                className="shrink-0 text-[18px] font-semibold tracking-tight text-neutral-400"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
