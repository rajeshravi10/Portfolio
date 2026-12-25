import { useEffect } from 'react'
import { Avatar, ButtonLink } from '@/components/common'
import { navLinks } from '@/data/profile'
import { useScrolled } from '@/hooks/useScrolled'
import { classNames } from '@/utils/classNames'
import styles from './Header.module.css'
import { MenuButton } from './MenuButton'
import { ThemeToggle } from './ThemeToggle'

interface HeaderProps {
  menuOpen: boolean
  setMenuOpen: (open: boolean) => void
}

export function Header({ menuOpen, setMenuOpen }: HeaderProps) {
  const scrolled = useScrolled()
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [setMenuOpen])

  return (
    <header className={classNames(styles.bar, scrolled && styles.scrolled)}>
      <div className={classNames('wrap', styles.inner)}>
        <a href="#top" className={styles.logo} aria-label="Rajeshkumar R, back to top"><Avatar size={40} alt="" /></a>
        <MenuButton open={menuOpen} controls="nav" onClick={() => setMenuOpen(!menuOpen)} />
        <nav id="nav" className={classNames(styles.nav, menuOpen && styles.open)}>
          {navLinks.map(({ href, label }) => (
            <a key={href} href={href} onClick={closeMenu}>{label}</a>
          ))}
          <ThemeToggle />
          <ButtonLink variant="contrast" href="#contact" onClick={closeMenu}>Hire me</ButtonLink>
        </nav>
      </div>
    </header>
  )
}
