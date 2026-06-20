const COMPANIES = ["Northwind", "Acme", "Lumen", "Vertex", "Cobalt", "Maple"]

export function LogoStrip() {
  return (
    <section className="bg-[#FDFDFD] py-10 border-y border-black/[0.06]">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-center text-xs font-medium uppercase tracking-[0.18em] text-gray-400">
          Trusted by fast-moving teams everywhere
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
          {COMPANIES.map((c) => (
            <span
              key={c}
              className="text-xl font-bold tracking-tight text-gray-300 hover:text-gray-500 flat-trans cursor-default"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
