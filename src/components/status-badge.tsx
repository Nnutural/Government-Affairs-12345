import { cn } from "@/lib/utils"

type StatusBadgeProps = {
  status: "done" | "running" | "waiting" | "info"
  label: string
  className?: string
}

const statusStyles: Record<StatusBadgeProps["status"], string> = {
  done: "border-emerald-200/80 bg-emerald-50 text-emerald-700",
  running: "border-sky-200/80 bg-sky-50 text-sky-700",
  waiting: "border-slate-200/80 bg-slate-50 text-slate-600",
  info: "border-[rgba(182,148,93,0.35)] bg-[rgba(182,148,93,0.12)] text-[var(--gov-gold)]",
}

export function StatusBadge({ status, label, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold tracking-[0.24em] uppercase",
        statusStyles[status],
        className,
      )}
    >
      <span className={cn("signal-dot h-2.5 w-2.5", status === "running" ? "status-running" : "")} />
      {label}
    </span>
  )
}
