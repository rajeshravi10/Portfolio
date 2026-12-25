import { Menu } from 'lucide-react'
import styles from './MenuButton.module.css'

interface MenuButtonProps {
  open: boolean
  /** id of the element the button shows and hides */
  controls: string
  onClick: () => void
}

export function MenuButton({ open, controls, onClick }: MenuButtonProps) {
  return (
    <button
      type="button"
      className={styles.menu}
      aria-label="Menu"
      aria-expanded={open}
      aria-controls={controls}
      onClick={onClick}
    >
      <Menu size={20} />
    </button>
  )
}
