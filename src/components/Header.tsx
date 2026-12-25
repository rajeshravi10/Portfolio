import { Menu, Moon, Sun } from 'lucide-react'
import { useEffect } from 'react'
import { navLinks } from '../data/profile'
import { useScrolled } from '../hooks/useScrolled'
import { useTheme } from '../hooks/useTheme'
import styles from './Header.module.css'

interface HeaderProps {
  menuOpen: boolean
  setMenuOpen: (open: boolean) => void
}

export function Header({ menuOpen, setMenuOpen }: HeaderProps) {
  const scrolled = useScrolled()
  const { theme, toggleTheme } = useTheme()
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [setMenuOpen])

  return (
    <header className={`${styles.bar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`wrap ${styles.inner}`}>
        <a href="#top" className={styles.logo}>RR<span className={styles.dot}>.</span></a>
        <button
          type="button"
          className={styles.menu}
          aria-label="Menu"
          aria-expanded={menuOpen}
          aria-controls="nav"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <Menu size={20} />
        </button>
        <nav id="nav" className={`${styles.nav} ${menuOpen ? styles.open : ''}`}>
          {navLinks.map(({ href, label }) => (
            <a key={href} href={href} onClick={closeMenu}>{label}</a>
          ))}
          <button
            type="button"
            className={styles.theme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={toggleTheme}
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <a className={`btn ${styles.hire}`} href="#contact" onClick={closeMenu}>Hire me</a>
        </nav>
      </div>
    </header>
  )
}
