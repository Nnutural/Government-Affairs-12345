import { cn } from "@/lib/utils"

type MetricStripProps = {
  label: string
  value: string
  detail?: string
  accent?: "blue" | "teal" | "gold"
}

const accentClasses = {
  blue: "from-[rgba(31,77,143,0.95)] to-[rgba(111,163,213,0.34)]",
  teal: "from-[rgba(46,127,137,0.95)] to-[rgba(128,198,205,0.32)]",
  gold: "from-[rgba(182,148,93,0.95)] to-[rgba(223,202,161,0.24)]",
} as const

export function MetricStrip({ label, value, detail, accent = "blue" }: MetricStripProps) {
  return (
    <div className="rounded-[1.4rem] border border-white/15 bg-white/8 p-4 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-sm">
      <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/62">
        {label}
      </p>
      <p className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-white">
        {value}
      </p>
      <div className={cn("mt-3 h-1.5 rounded-full bg-white/10")}>
        <div className={cn("h-1.5 w-2/3 rounded-full bg-gradient-to-r", accentClasses[accent])} />
      </div>
      {detail ? <p className="mt-3 text-sm text-white/72">{detail}</p> : null}
    </div>
  )
}
