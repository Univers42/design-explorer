import type { ReactNode } from "react"

export function SectionLabel({
  children,
  chip,
}: {
  children: ReactNode
  chip?: string
}) {
  return (
    <div className="mb-8 flex items-center gap-4">
      <span className="border-[3px] border-ink bg-myellow px-3 py-1 text-[11px] font-black uppercase tracking-[0.22em] text-ink [box-shadow:3px_3px_0_0_var(--ink)]">
        {chip}
      </span>
      <h2 className="text-3xl font-black lowercase tracking-tight text-ink sm:text-4xl">
        {children}
      </h2>
      <span className="hidden h-[3px] flex-1 bg-ink sm:block" aria-hidden />
    </div>
  )
}
