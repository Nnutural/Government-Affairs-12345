import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

type PageIntroProps = {
  eyebrow: string
  title: string
  description: string
  highlight?: string
  actions?: ReactNode
  aside?: ReactNode
  className?: string
}

export function PageIntro({
  eyebrow,
  title,
  description,
  highlight,
  actions,
  aside,
  className,
}: PageIntroProps) {
  return (
    <section
      className={cn(
        "glass-panel relative overflow-hidden rounded-[2rem] border border-white/70 px-6 py-8 shadow-[var(--shadow-panel)] sm:px-8 lg:px-10 lg:py-10",
        className,
      )}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(69,119,182,0.55),transparent)]" />
      <div className="absolute -right-16 top-0 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(111,163,213,0.2),rgba(111,163,213,0))]" />
      <div className="absolute bottom-0 left-0 h-28 w-48 bg-[radial-gradient(circle_at_bottom_left,rgba(46,127,137,0.14),rgba(46,127,137,0))]" />
      <div className={cn("relative grid gap-8 xl:grid-cols-[1fr_280px]", aside ? "xl:grid-cols-[1fr_280px]" : "")}>
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <p className="rounded-full border border-[rgba(69,119,182,0.2)] bg-[rgba(255,255,255,0.72)] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--gov-blue-deep)]">
              {eyebrow}
            </p>
            {highlight ? (
              <span className="rounded-full border border-[rgba(182,148,93,0.22)] bg-[rgba(255,248,237,0.88)] px-3 py-1 text-xs font-medium text-[var(--gov-gold)]">
                {highlight}
              </span>
            ) : null}
          </div>
          <h1 className="text-balance mt-5 max-w-4xl font-serif text-4xl font-semibold leading-tight tracking-[-0.04em] text-[var(--ink-strong)] sm:text-5xl">
            {title}
          </h1>
          <p className="text-pretty mt-5 max-w-3xl text-base leading-8 text-[var(--ink-soft)] sm:text-[1.0625rem]">
            {description}
          </p>
          {actions ? <div className="mt-7 flex flex-wrap gap-3">{actions}</div> : null}
        </div>
        {aside ? <div className="relative">{aside}</div> : null}
      </div>
    </section>
  )
}
