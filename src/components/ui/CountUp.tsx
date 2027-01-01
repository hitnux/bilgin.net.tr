'use client'

import { motion, useInView } from 'framer-motion'
import { useEffect, useRef } from 'react'

interface CountUpProps {
  target: number
  suffix?: string
  duration?: number
}

export function CountUp({ target, suffix = '', duration = 2 }: CountUpProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  return (
    <span ref={ref}>
      {isInView ? (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <Counter target={target} duration={duration} />
          {suffix}
        </motion.span>
      ) : (
        '0' + suffix
      )}
    </span>
  )
}

function Counter({ target, duration }: { target: number; duration: number }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    let startTime: number | null = null
    let frameId = 0

    const step = (timestamp: number) => {
      if (startTime === null) startTime = timestamp
      const progress = duration <= 0 ? 1 : Math.min((timestamp - startTime) / (duration * 1000), 1)
      const eased = 1 - Math.pow(1 - progress, 3) // easeOutCubic
      const current = Math.floor(target * eased)

      if (ref.current) {
        ref.current.textContent = String(current)
      }

      if (progress < 1) {
        frameId = requestAnimationFrame(step)
      }
    }

    frameId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frameId)
  }, [duration, target])

  return <span ref={ref}>0</span>
}
