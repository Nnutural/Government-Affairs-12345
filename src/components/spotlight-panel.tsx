import { useRef, useState, type HTMLAttributes, type ReactNode } from "react"
import { cn } from "@/lib/utils"

type SpotlightPanelProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode
  spotlightColor?: string
}

export function SpotlightPanel({
  children,
  className,
  spotlightColor = "rgba(111, 163, 213, 0.22)",
  ...props
}: SpotlightPanelProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [opacity, setOpacity] = useState(0)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  return (
    <div
      ref={ref}
      onMouseMove={(event) => {
        if (!ref.current) {
          return
        }
        const rect = ref.current.getBoundingClientRect()
        setPosition({
          x: event.clientX - rect.left,
          y: event.clientY - rect.top,
        })
      }}
      onMouseEnter={() => setOpacity(0.8)}
      onMouseLeave={() => setOpacity(0)}
      className={cn("spotlight-panel relative overflow-hidden", className)}
      {...props}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity,
          background: `radial-gradient(circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 72%)`,
        }}
      />
      {children}
    </div>
  )
}
