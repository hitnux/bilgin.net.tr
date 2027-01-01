'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

const COARSE_POINTER_QUERY = '(pointer: coarse)'

function subscribeToCoarsePointer(callback: () => void) {
  if (typeof window === 'undefined') return () => {}

  const mediaQuery = window.matchMedia(COARSE_POINTER_QUERY)
  mediaQuery.addEventListener('change', callback)
  return () => mediaQuery.removeEventListener('change', callback)
}

function getCoarsePointerSnapshot() {
  return typeof window !== 'undefined' && window.matchMedia(COARSE_POINTER_QUERY).matches
}

function getCoarsePointerServerSnapshot() {
  return false
}

export function CustomCursor() {
  const isCoarsePointer = useSyncExternalStore(
    subscribeToCoarsePointer,
    getCoarsePointerSnapshot,
    getCoarsePointerServerSnapshot,
  )
  const [visible, setVisible] = useState(false)
  const [hovering, setHovering] = useState(false)
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const springConfig = { damping: 25, stiffness: 300 }
  const x = useSpring(cursorX, springConfig)
  const y = useSpring(cursorY, springConfig)

  useEffect(() => {
    if (isCoarsePointer) return

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16)
      cursorY.set(e.clientY - 16)
    }

    const handleEnter = () => setVisible(true)
    const handleLeave = () => setVisible(false)

    const addHoverListeners = () => {
      document.querySelectorAll('a, button, [data-hover]').forEach((el) => {
        el.addEventListener('mouseenter', () => setHovering(true))
        el.addEventListener('mouseleave', () => setHovering(false))
      })
    }

    window.addEventListener('mousemove', moveCursor)
    document.addEventListener('mouseenter', handleEnter)
    document.addEventListener('mouseleave', handleLeave)
    addHoverListeners()

    // Re-observe for dynamically added elements
    const observer = new MutationObserver(addHoverListeners)
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      document.removeEventListener('mouseenter', handleEnter)
      document.removeEventListener('mouseleave', handleLeave)
      observer.disconnect()
    }
  }, [cursorX, cursorY, isCoarsePointer])

  // Hide on coarse-pointer devices after hydration has synchronized the media query.
  if (isCoarsePointer) {
    return null
  }

  return (
    <motion.div
      className="fixed top-0 left-0 w-8 h-8 rounded-full border border-white/30 pointer-events-none z-[9999] mix-blend-difference"
      style={{ x, y, opacity: visible ? 1 : 0 }}
      animate={{
        scale: hovering ? 2 : 1,
        backgroundColor: hovering ? 'rgba(255,255,255,0.1)' : 'transparent',
      }}
      transition={{ duration: 0.15 }}
    />
  )
}
