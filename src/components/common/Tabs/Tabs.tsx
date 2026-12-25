import styles from './Tabs.module.css'

interface TabsProps {
  labels: readonly string[]
  active: number
  onSelect: (index: number) => void
}

export function Tabs({ labels, active, onSelect }: TabsProps) {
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
