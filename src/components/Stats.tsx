import { stats } from '../data/profile'
import { Reveal } from './Section'
import styles from './Stats.module.css'

export function Stats() {
  return (
    <Reveal className={`wrap ${styles.stats}`}>
      {stats.map(({ value, label }) => (
        <div key={value}>
          <h2 className={`grad ${styles.value}`}>{value}</h2>
          <p>{label}</p>
        </div>
      ))}
    </Reveal>
  )
}
