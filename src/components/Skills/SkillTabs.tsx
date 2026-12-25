import styles from './SkillTabs.module.css'

interface SkillTabsProps {
  labels: readonly string[]
  active: number
  onSelect: (index: number) => void
}

export function SkillTabs({ labels, active, onSelect }: SkillTabsProps) {
  return (
    <div className={styles.tabs}>
      {labels.map((label, i) => (
        <button key={label} type="button" className={styles.tab} aria-pressed={active === i} onClick={() => onSelect(i)}>
          {label}
        </button>
      ))}
    </div>
  )
}
