import { ArrowUp } from 'lucide-react'
import type { MouseEvent } from 'react'
import { useScrolled } from '../hooks/useScrolled'
import styles from './BackToTop.module.css'

export function BackToTop({ onActivate }: { onActivate: () => void }) {
  const scrolled = useScrolled()

  const goToTop = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    onActivate()
    // While this link keeps focus, Chrome ends the smooth scroll a few pixels early.
    e.currentTarget.blur()
    window.scrollTo({ top: 0 })
  }

  return (
    <a
      hidden={!scrolled}
      className={`btn rise ${styles.up}`}
      href="#top"
      aria-label="Back to top"
      title="Back to top"
      onClick={goToTop}
    >
      <ArrowUp size={22} strokeWidth={2.5} />
    </a>
  )
}
