import { techStrip } from '../data/profile'
import styles from './TechStrip.module.css'

export function TechStrip() {
  return (
    <div className={styles.strip}>
      <div className={styles.track}>
        {techStrip.map((name) => <span key={name}>{name}</span>)}
        {/* Second copy makes the loop continuous */}
        {techStrip.map((name) => <span key={`${name}-copy`} aria-hidden="true">{name}</span>)}
      </div>
    </div>
  )
}
