import { useEffect, useRef, useState } from "react"

type CountUpProps = {
  to: number
  from?: number
  duration?: number
  className?: string
  suffix?: string
}

export function CountUp({ to, from = 0, duration = 1200, className, suffix = "" }: CountUpProps) {
  const ref = useRef<HTMLSpanElement | null>(null)
  const frameRef = useRef<number | null>(null)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) {
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 },
    )

    observer.observe(node)

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const node = ref.current
    if (!node || !started) {
      return
    }

    const start = performance.now()
    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - (1 - progress) * (1 - progress)
      const value = Math.round(from + (to - from) * eased)
      node.textContent = `${value}${suffix}`
      if (progress < 1) {
        frameRef.current = window.requestAnimationFrame(step)
      }
    }

    frameRef.current = window.requestAnimationFrame(step)

    return () => {
      if (frameRef.current) {
        window.cancelAnimationFrame(frameRef.current)
      }
    }
  }, [duration, from, started, suffix, to])

  return <span ref={ref} className={className}>{`${from}${suffix}`}</span>
}
