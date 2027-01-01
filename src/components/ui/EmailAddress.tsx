'use client'

import { useSyncExternalStore } from 'react'

const EMAIL = `mail${String.fromCharCode(64)}bilgin.net.tr`
const PLACEHOLDER = 'mail [at] bilgin.net.tr'
const subscribe = () => () => {}
const getClientSnapshot = () => true
const getServerSnapshot = () => false

export function useHydrated() {
  return useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot)
}

export function EmailLink({ className }: { className?: string }) {
  const ready = useHydrated()

  return ready ? (
    <a href={`mailto:${EMAIL}`} className={className}>
      {EMAIL}
    </a>
  ) : (
    <span className={className}>{PLACEHOLDER}</span>
  )
}

export function EmailText({ className }: { className?: string }) {
  const ready = useHydrated()

  return <span className={className}>{ready ? EMAIL : PLACEHOLDER}</span>
}
