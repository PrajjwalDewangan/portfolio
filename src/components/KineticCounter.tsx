import { useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

interface KineticCounterProps {
  value: string
  className?: string
}

export function KineticCounter({ value, className }: KineticCounterProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    if (!isInView) return

    const match = value.match(/^([^0-9]*)([0-9,.]+)(.*)$/)
    if (!match) {
      setDisplay(value)
      return
    }

    const [, prefix, numStr, suffix] = match
    const hasComma = numStr.includes(',')
    const decimals = numStr.includes('.') ? numStr.split('.')[1].length : 0
    const target = parseFloat(numStr.replace(/,/g, ''))

    const duration = 950
    const startTime = performance.now()

    let rafId = 0
    const tick = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(1, elapsed / duration)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = target * eased

      let formatted =
        decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString()
      if (hasComma) {
        const parts = formatted.split('.')
        parts[0] = Number(parts[0]).toLocaleString('en-US')
        formatted = parts.join('.')
      }

      setDisplay(`${prefix}${formatted}${suffix}`)

      if (progress < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        setDisplay(value)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [isInView, value])

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  )
}
