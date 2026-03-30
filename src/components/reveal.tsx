import { useEffect, useRef, useState, type HTMLAttributes, type ReactNode } from "react"
import { cn } from "@/lib/utils"

type RevealProps = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode
  delayMs?: number
  blur?: boolean
}

export function Reveal({
  children,
  className,
  delayMs = 0,
  blur = false,
  style,
  ...props
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) {
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.16 },
    )

    observer.observe(node)

    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={cn("reveal-block", visible && "is-visible", blur && "reveal-blur", className)}
      style={{ ...style, transitionDelay: `${delayMs}ms` }}
      {...props}
    >
      {children}
    </div>
  )
}
