import { useSyncExternalStore } from 'react'

function subscribe(onChange: () => void) {
  window.addEventListener('scroll', onChange, { passive: true })
  return () => window.removeEventListener('scroll', onChange)
}

const isScrolled = () => window.scrollY > 8

export function useScrolled(): boolean {
  return useSyncExternalStore(subscribe, isScrolled)
}
