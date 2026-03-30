import type { PropsWithChildren, ReactNode } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"

type SectionCardProps = PropsWithChildren<{
  title: string
  description?: string
  action?: ReactNode
  eyebrow?: string
  tone?: "default" | "hero" | "dark"
  className?: string
  contentClassName?: string
}>

export function SectionCard({
  title,
  description,
  action,
  eyebrow,
  tone = "default",
  className,
  contentClassName,
  children,
}: SectionCardProps) {
  return (
    <Card
      className={cn(
        "relative overflow-hidden border-white/70 bg-white/86 shadow-[var(--shadow-card)]",
        tone === "hero" &&
          "bg-[linear-gradient(180deg,rgba(248,251,255,0.97),rgba(239,246,255,0.92))]",
        tone === "dark" &&
          "border-[rgba(255,255,255,0.1)] bg-[linear-gradient(180deg,rgba(9,20,39,0.96),rgba(11,28,53,0.94))] text-white shadow-[0_30px_90px_rgba(8,16,34,0.36)]",
        className,
      )}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(69,119,182,0.45),transparent)]" />
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div>
          {eyebrow ? (
            <p
              className={cn(
                "mb-3 text-[11px] font-semibold uppercase tracking-[0.26em]",
                tone === "dark" ? "text-white/58" : "text-[var(--gov-blue)]",
              )}
            >
              {eyebrow}
            </p>
          ) : null}
          <CardTitle className={cn("text-lg", tone === "dark" ? "text-white" : "text-[var(--ink-strong)]")}>
            {title}
          </CardTitle>
          {description ? (
            <CardDescription className={cn("mt-1", tone === "dark" ? "text-white/68" : "")}>
              {description}
            </CardDescription>
          ) : null}
        </div>
        {action}
      </CardHeader>
      <CardContent className={contentClassName}>{children}</CardContent>
    </Card>
  )
}
