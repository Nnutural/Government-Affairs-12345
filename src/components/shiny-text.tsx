import type React from "react"
import { cn } from "@/lib/utils"

type ShinyTextProps = {
  text: string
  className?: string
  color?: string
  shineColor?: string
  duration?: number
}

export function ShinyText({
  text,
  className,
  color = "rgba(31,77,143,0.9)",
  shineColor = "rgba(255,255,255,0.98)",
  duration = 4.6,
}: ShinyTextProps) {
  return (
    <span
      className={cn("shiny-text inline-block", className)}
      style={
        {
          "--shiny-color": color,
          "--shiny-shine": shineColor,
          "--shiny-duration": `${duration}s`,
        } as React.CSSProperties
      }
    >
      {text}
    </span>
  )
}
