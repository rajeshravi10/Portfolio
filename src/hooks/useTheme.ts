import { useCallback, useState } from 'react'

export type Theme = 'light' | 'dark'

// The inline script in index.html has already set this class before first paint.
const root = () => document.getElementById('app')!

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => (root().classList.contains('dark') ? 'dark' : 'light'))

  const toggleTheme = useCallback(() => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark'
    root().className = next
    setTheme(next)
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Storage can be blocked; the theme still changes for this visit.
    }
  }, [theme])

  return { theme, toggleTheme }
}
